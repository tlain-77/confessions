"""以实录校准字头，输出差异清单，复核后生成共用的剪口、字幕与动作时间。"""
import argparse
from difflib import SequenceMatcher
from functools import lru_cache
import re
import subprocess as sp
import numpy as np
import soundfile as sf
from pypinyin import lazy_pinyin
from common import *


def transcribe(ep, model):
    from scipy.ndimage import maximum_filter1d, uniform_filter1d
    import sherpa_onnx
    cache = work(ep)
    orig = cache/'orig.wav'
    sp.run(['ffmpeg','-nostdin','-v','error','-y','-i',source(ep),'-ac','1','-ar','16000',orig],check=True)
    x,sr = sf.read(orig,dtype='float32')
    e = 10*np.log10(1e-10+np.mean(x[:len(x)//160*160].reshape(-1,160)**2,axis=1))
    score = uniform_filter1d(e,size=25)+maximum_filter1d(e,size=31)
    edges = [0]
    while len(e)-edges[-1]>1600:
        opts = np.arange(edges[-1]+600,edges[-1]+1550)
        edges.append(int(opts[np.argmin(score[opts]+.006*abs(opts-edges[-1]-1100))]))
    edges.append(len(e))
    rec = sherpa_onnx.OfflineRecognizer.from_sense_voice(model=str(model/'model.int8.onnx'),
        tokens=str(model/'tokens.txt'), language='zh', use_itn=False, num_threads=1)
    out = []
    for a,b in zip(edges,edges[1:]):
        st = rec.create_stream()
        st.accept_waveform(sr,x[a*160:b*160])
        rec.decode_stream(st)
        r = st.result
        out.append(dict(start=a/100,end=b/100,text=r.text,tokens=list(r.tokens),
                        times=[round(a/100+v,3) for v in r.timestamps]))
        print(ep, b/100, 's',flush=True)
    save(cache/'rec.json',out)


def han(x):
    return re.sub('[^一-鿿]', '', x)


def lines(text):
    # 优先按句读分行。每行维持一个意群，避免字幕一闪而过。
    text = text.strip()
    for mark in ['"', "'"]:
        parts = text.split(mark)
        text = parts[0]+''.join(('“' if i%2==0 else '”')+p for i,p in enumerate(parts[1:]))
    if text.count('“')!=text.count('”'):
        text = text.strip('“”')
    if '|' in text:
        return text.split('|')
    n = len(text)
    @lru_cache(None)
    def best(i):
        if i == n:
            return 0, []
        options = []
        for k in range(i+1,min(i+26,n)+1):
            part = text[i:k]
            if not han(part) or part[-1] in '“《（' or (k<n and text[k] in '”》，。！、；：？）'):
                continue
            if k<n and re.match('[A-Za-z]',text[k]) and re.match('[A-Za-z]',text[k-1]):
                continue
            gap = 0 if k==n or part[-1] in '。！；？' else 2 if part[-1] in '，：”' else 4 if part[-1]=='、' else 19
            cost, tail = best(k)
            penalty = (.05*(len(part)-16)**2 + 4*max(0,6-len(part))**2 + 1.5*max(0,len(part)-22)**2)
            options.append((cost+gap+penalty,[part.strip()]+tail))
        return min(options,default=(1e6, []))
    return best(0)[1]


def compare(ep):
    cache = work(ep)
    cfg = path(ep)/'口播.json'
    changes = read(cfg) if cfg.is_file() else {}
    cues = spec(ep)['cues']
    text = [changes.get(str(i),c['sub']) for i,c in enumerate(cues)]
    if ep in FIRST:
        text[0] = 'Hello，我是 tlain。|那么我们继续'+('来' if ep!=27 else '')+'读《忏悔录》。|'+text[0]
    parts = [(i,s) for i,t in enumerate(text) for s in lines(t)]
    asr = read(cache/'rec.json')
    seq = [(c,t) for row in asr for word,t in zip(row['tokens'],row['times']) for c in han(word)
           if not any(a<=t<b for a,b in changes.get('cuts',[]))]
    spoken = ''.join(c for c,t in seq)
    written = ''.join(han(t) for i,t in parts)
    indices = [i for i,t in parts for _ in han(t)]
    assert set(indices)==set(range(len(cues)))
    @lru_cache(None)
    def syllable(c):
        return lazy_pinyin(c)[0]
    sm = SequenceMatcher(None,list(map(syllable,spoken)),list(map(syllable,written)),autojunk=False)
    ts = np.full(len(written),np.nan)
    diffs = []
    for op,a,b,c,d in sm.get_opcodes():
        if op!='equal':
            diffs.append((indices[min(c,len(indices)-1)],seq[min(a,len(seq)-1)][1],
                          written[max(0,c-5):c],written[c:d],spoken[a:b],written[d:d+5]))
        if b>a and d>c:
            ts[c:d] = np.interp(np.linspace(0,b-a-1,d-c),np.arange(b-a),[t for z,t in seq[a:b]])
    known = np.flatnonzero(np.isfinite(ts))
    # 插值补齐自动识别漏字。长段落差异必须回到原声检查。
    ts = np.interp(np.arange(len(ts)),known,ts[known])
    output = [f'{i:3} {t:7.2f} {left}【{old}→{new}】{right}' for i,t,left,old,new,right in diffs]
    (cache/'diff.txt').write_text('\n'.join(output)+'\n')
    print(ep,len(spoken),len(written),round(sm.ratio(),4),'差异',len(diffs))
    if sm.ratio()<.85:
        raise ValueError('原声和分句不匹配')
    return parts,ts,cues,changes


def build(ep):
    parts,ts,cues,changes = compare(ep)
    cache = work(ep)
    x,sr = sf.read(cache/'orig.wav',dtype='float32')
    assert sr == 16000
    if changes.get('hum'):
        # 让断句检测与混音看到相同的低频底噪，避免嗡声被当成持续讲话。
        from scipy.signal import butter, iirnotch, sosfilt
        sos=[butter(2,72,btype='high',fs=sr,output='sos')]
        for freq,width in ((50,3),(100,2),(200,1.6)):
            sos.append(np.hstack(iirnotch(freq,freq/width,fs=sr)))
        x=sosfilt(np.vstack(sos),x)
    e = 10*np.log10(1e-11+np.mean(x[:len(x)//160*160].reshape(-1,160)**2,axis=1))
    active = np.where(e>-38)[0]
    first = float(changes.get('first',active[0]/100)) if ep in BOOKS else {25:.51,26:.73,27:.86}[ep]
    lead = round(7-first,3)
    last = min(len(e)/100-.3,active[-1]/100+.24)
    silence = [((active[k]+1)/100,active[k+1]/100) for k in np.where(np.diff(active)>=14)[0] if active[k]>150]
    raw = []
    pos = 0
    for i,t in parts:
        words = ts[pos:pos+len(han(t))].tolist()
        pos += len(words)
        start = words[0] if raw else first
        if raw and start<=raw[-1]['words'][-1]:
            raise ValueError(f'漏字需复听 {i} {t} {start}')
        raw.append(dict(i=i,t=t,s=start,words=words))
    # 有些字头被识别到前一句尾部的停顿中。用波形确认的原录音秒数重新定位。
    for ch,old,new in changes.get('onsets',[]):
        hits=[(r,j) for r in raw for j,(c,t) in enumerate(zip(han(r['t']),r['words']))
              if c==ch and abs(t-old)<.0005]
        if len(hits)!=1 or abs(new-old)>.25:
            raise ValueError(f'字头修订不匹配 {ch} {old}')
        r,j=hits[0]
        r['words'][j]=new
        if j==0:r['s']=new
    chapters = {i for i in range(1,len(cues)) if cues[i]['sec']!=cues[i-1]['sec']}
    heads = {r['s'] for n,r in enumerate(raw) if r['i'] in chapters and raw[n-1]['i']!=r['i']}
    cuts = [*changes.get('cuts',[])]
    # 对指定的同讲原声接回或补读，保留短语头尾的静音和参考片段。
    protected=list(changes.get('preserve_intervals',[]))
    if changes.get('preserve_takes'):
        for take in changes.get('source_takes',[]):
            protected.extend([(take['from'],take['to']),(take['at'],take['at']+take['to']-take['from'])])
        for take in [*changes.get('repairs',[]),changes.get('reference')]:
            if take:protected.append((take['start'],take['end']))
    # 保留呼吸，长静默仅截中段。分节时留出翻页与音乐过门。
    for a,b in silence:
        if any(a<v+.15 and b>u-.15 for u,v in cuts):
            continue
        dur = b-a
        if any(b-.35<=h<=b+.25 for h in heads):
            keep = 1.78
        elif dur>.63:
            keep = min(.79,.53+.22*(dur-.63))
        else:
            continue
        mid = (a+b)/2
        if any(a+min(keep,dur)/2<v+.025 and b-min(keep,dur)/2>u-.025 for u,v in protected):
            continue
        if dur>keep+.03:
            cuts.append([round(float(a+keep/2),3),round(float(b-keep/2),3)])
        elif keep>dur+.05:
            cuts.append([round(float(mid),3),round(float(mid+dur-keep),3)])
    cuts.sort()
    if any(max(a,b)+.06>c for (a,b),(c,d) in zip(cuts,cuts[1:])):
        raise ValueError('相邻剪口距离过短')
    def shift(t):
        return round(float(t+lead-sum(max(0,min(t,b)-a) if b>a else (b-a if t>=a else 0) for a,b in cuts)),3)
    rows = []
    for k,r in enumerate(raw):
        words = [shift(t) for t in r['words']]
        start = shift(r['s'])
        end = min(shift(raw[k+1]['s']),max(start+.94,words[-1]+.44)) if k+1<len(raw) else shift(last)
        row = dict(i=r['i'],s=start,e=round(end,3),words=words,t=r['t'])
        if not start<=words[0]<=words[-1]<row['e']:
            raise ValueError(str(row))
        rows.append(row)
    # 同一讲有逐字相同的正确通读时，连同字头一起移动。仅在静音处接缝。
    for take in changes.get('source_takes',[]):
        a,b,c=map(shift,(take['from'],take['to'],take['at']))
        assert abs((b-a)-(take['to']-take['from']))<.001
        assert abs(shift(take['at']+b-a)-c-b+a)<.001
        def anchors(u,v):
            return [(r,j,ch) for r in rows for j,(ch,t) in enumerate(zip(han(r['t']),r['words'])) if u<=t<v]
        source_words=anchors(a,b)
        target_words=anchors(c,c+b-a)
        assert ''.join(t[2] for t in source_words)==take['text']==''.join(t[2] for t in target_words)
        for (src,j,ch),(dst,k,_) in zip(source_words,target_words):
            dst['words'][k]=round(src['words'][j]+c-a,3)
            # 反向接回或明确要求重排的段落，用实际字头触发新字幕与前景。
            if k==0 and take.get('align_start',a>c):
                dst['s']=dst['words'][k]
        take.update(begin=a,end=b,dest=c)
    # 定稿后按实际补读的每个字头微调。时间为相对该条补读的秒数。
    for n,offsets in changes.get('retake_words',{}).items():
        plan=changes['repairs'][int(n)-1]
        a,b=map(shift,(plan['start'],plan['end']))
        times=[round(a+t,3) for t in offsets]
        anchors=[(r,k,ch) for r in rows for k,ch in enumerate(han(r['t'])) if a<=r['words'][k]<b]
        if ''.join(ch for r,k,ch in anchors)!=han(plan['text']) or len(anchors)!=len(times):
            raise ValueError(f'补读 {n} 字数或内容已改变')
        assert times==sorted(times) and times[0]>=a and times[-1]<b
        for (r,k,_),t in zip(anchors,times):
            r['words'][k]=t
            if k==0:
                r['s']=t
    for r,nxt in zip(rows,rows[1:]):
        # 同讲原声或补读移入后，仍给最后一个字留够显示时间。
        if changes.get('preserve_takes'):
            r['e']=max(r['e'],round(r['words'][-1]+.44,3))
        # 字头表只记录汉字。句尾朗读的拉丁词要保留到发音结束。
        if changes.get('hold_latin') and re.search(r'[a-zA-Z]{3,}[。！？、，：；”]*$',r['t']):
            r['e']=max(r['e'],round(min(nxt['s']-.05,r['words'][-1]+3.8),3))
        r['e']=min(r['e'],nxt['s'])
        assert r['words']==sorted(r['words']) and r['s']<=r['words'][0]<=r['words'][-1]<r['e'], (r,nxt)
    assert all(u['e']<=v['s'] for u,v in zip(rows,rows[1:]))
    save(path(ep)/'timing.json',rows)
    edits=dict(lead=lead,stop=round(float(last+.28),3),cuts=cuts)
    if changes.get('hum'):edits['hum']=True
    if changes.get('source_takes'):edits['source_takes']=changes['source_takes']
    save(path(ep)/'edits.json',edits)
    srt(ep).write_text('\n'.join(f"{k}\n{stamp(r['s'])} --> {stamp(r['e'])}\n{r['t']}\n" for k,r in enumerate(rows,1)))
    out=[]
    for j,r in enumerate(changes.get('repairs',[]),1):
        ref=changes['reference']
        z=dict(r,start=shift(r['start']),end=shift(r['end']),
               reference=dict(ref,start=shift(ref['start']),end=shift(ref['end'])))
        save(path(ep)/f'补读{j}.json',z)
    print(ep, round(rows[-1]['e']+6.6,3),len(rows),'条字幕',len(cuts),'处停顿调整')
    print('检查长短句',[(r['i'],r['t'],round(r['e']-r['s'],2)) for r in rows if not .75<=r['e']-r['s']<=7.7])


if __name__=='__main__':
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument('ep',type=int,choices=EPISODES)
    ap.add_argument('step',choices=('transcribe','compare','build'))
    ap.add_argument('--model',type=Path,default=Path('.work/audio/sherpa-onnx-sense-voice-zh-en-ja-ko-yue-2024-07-17'))
    args=ap.parse_args()
    if args.step=='transcribe':
        transcribe(args.ep,args.model)
    elif args.step=='compare':
        compare(args.ep)
    else:
        build(args.ep)
