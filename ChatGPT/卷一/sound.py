"""重建干声，抑制独立脉冲，生成补读候选，再以核准的等长干声配乐。"""
from common import *
import argparse
import subprocess as sp
import sys
sys.path[:0]=[str(ROOT),str(ROOT/'.work/audio/libs')]
import audio
from v4 import voice_clean, retake


def setup(ep):
    d=work(ep)
    cuts=read(path(ep)/'edits.json')
    audio.WORK=audio.SCRATCH=d
    audio.SOURCE=source(ep)
    audio.VOICE=d/'voice.wav'
    audio.MIX=d/'mix.wav'
    audio.SUBS=read(path(ep)/'timing.json')
    audio.S0,audio.S1=audio.SUBS[0]['s'],audio.SUBS[-1]['e']
    audio.LEAD=cuts['lead']
    audio.EDITS=cuts['cuts']
    audio.TOTAL=round(audio.S1+6.6,3)
    audio.N=round(audio.TOTAL*audio.SR)
    return d,cuts


def same_voice(track,takes):
    # 使用本讲同一句的另一次正确朗读，不混入配乐、不改变总采样数。
    import numpy as np
    import soundfile as sf
    with sf.SoundFile(track,mode='r+') as wav:
        sr=wav.samplerate
        assert sr==48000 and wav.channels==1
        for take in takes:
            a,b,c=[round(sr*take[k]) for k in ('begin','end','dest')]
            size=b-a
            assert 0<=a<b<=len(wav) and 0<=c and c+size<=len(wav) and (b<=c or c+size<=a)
            wav.seek(a);x=wav.read(size,dtype='float32')
            wav.seek(c);y=wav.read(size,dtype='float32')
            f=round(sr*.014)
            assert max(np.sqrt(np.mean(z*z)) for z in (x[:f],x[-f:],y[:f],y[-f:]))<.018
            factor=np.clip(np.linalg.norm(y)/max(1e-7,np.linalg.norm(x)),.83,1.17)
            x*=min(factor,.77/max(1e-6,np.max(np.abs(x))))
            fade=np.sin(np.linspace(0,np.pi/2,f))**2
            x[:f]=x[:f]*fade+y[:f]*(1-fade)
            x[-f:]=x[-f:]*(1-fade)+y[-f:]*fade
            wav.seek(c);wav.write(x)
            print('同讲原声等长接回',take['text'],c/sr,size,flush=True)


def build(ep,task,models,approved):
    d,cuts=setup(ep)
    if os.getenv('AUDIO_TEMP'):
        scratch=Path(os.environ['AUDIO_TEMP']).resolve()/('audio-'+str(ep))
        scratch.mkdir(exist_ok=True,parents=True)
        audio.SCRATCH=scratch
        audio.MIX=scratch/'mix.wav'
    clean=d/'clean.wav'
    if task=='clean':
        if clean.exists() or (d/'voice.json').exists():
            raise FileExistsError('已有净化结果，请另存后再重建')
        audio.voice(cuts['stop'],hum=cuts.get('hum',False))
        if cuts.get('source_takes'):same_voice(audio.VOICE,cuts['source_takes'])
        changes=path(ep)/'口播.json'
        exclude=read(changes).get('exclude',[]) if changes.exists() else []
        r=voice_clean.clean(audio.VOICE,clean,d/'voice.json',timing=path(ep)/'timing.json',exclude=exclude)
        print({k:v for k,v in r.items() if k!='events'},flush=True)
        audio.VOICE.unlink()
    elif task=='draft':
        for plan in sorted(path(ep).glob('补读*.json')):
            folder=d/plan.stem
            if folder.exists():
                if read(folder/'draft.json')['plan']!=read(plan):
                    raise ValueError(f'{folder} 旧版台词不同，请另存')
                continue
            print('试读',plan,flush=True)
            retake.draft(clean,plan,folder,models,read(plan).get('speed',1.),12)
    elif task=='mix':
        if (d/'verified.m4a').exists():
            raise FileExistsError('已存在混音，避免意外覆盖')
        voice=clean
        if approved:
            voice=d/'retake.wav'
            retake.apply(clean,[d/p for p in approved],voice)
        audio.VOICE=voice
        midi,starts=audio.score(ep,cues=spec(ep)['cues'])
        music=audio.synthesize(midi)
        cfg=path(ep)/'口播.json'
        trims=read(cfg).get('peak_trims',[]) if cfg.exists() else []
        audio.mix(music,starts,peak_trims=trims)
        track=d/'mix.m4a'
        sp.run(['ffmpeg','-nostdin','-v','error','-y','-i',audio.MIX,'-c:a','aac','-b:a','192k',track],check=True)
        duration=float(sp.check_output(['ffprobe','-v','error','-show_entries','stream=duration',
            '-of','csv=p=0',track]))
        if abs(duration-audio.TOTAL)>.025:
            raise ValueError('音轨时长不符')
        sp.run(['ffmpeg','-nostdin','-v','error','-xerror','-i',track,'-f','null','-'],check=True)
        save(d/'audio.json',dict(approved=approved,sha256=retake.digest(track),duration=duration))
        track.replace(d/'verified.m4a')
        for p in (midi,music,audio.MIX):
            p.unlink()
        if approved:
            voice.unlink()


if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('ep',type=int,choices=EPISODES)
    p.add_argument('task',choices=['clean','draft','mix'])
    p.add_argument('--models',type=Path,default=Path('.work/zipvoice'))
    p.add_argument('--approved',nargs='+',default=[],help='复核通过的候选目录名，如 补读1 补读2')
    build(**vars(p.parse_args()))
