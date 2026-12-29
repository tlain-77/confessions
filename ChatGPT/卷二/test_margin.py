"""核对场数取整、旁注与字头映射，以及回读区间的完整性。"""
from pathlib import Path
import json
import sys
import unittest

sys.path.insert(0,str(Path(__file__).resolve().parent))
from audit import count
from margin import INK, parse_notes, pen, HAN
from verify import coverage
from common import NEXT_TWO, SIX_SEVEN, SIX_EIGHT, read, path, spec, srt, stamp
from 大巧思 import bind, PROGRAMS


class Editions(unittest.TestCase):
    def test_plans(self):
        for ep,scenes,special in [(30,99,84),(31,99,84),(32,100,85),(33,109,93),
                                  (34,102,20),(35,110,22),(36,110,15),(37,110,19),
                                  (38,112,21),(39,99,19),(40,129,14),(41,105,16),
                                  (42,116,15),(43,106,18),(44,98,15),(45,98,20),(46,132,18)]:
            p=path(ep)
            ideas=json.loads((p/'创意.json').read_text())
            cues=json.loads((p/'timing.json').read_text())
            speech=HAN.sub('',''.join(cue['t'] for cue in cues))
            notes=list(parse_notes(ep))
            self.assertEqual(len(ideas)+len(notes),special)
            if ep >= NEXT_TWO[0]:
                self.assertLessEqual(100*special,85*scenes)
                features=json.loads((p/'大巧思.json').read_text())
                used={(r['first'],r['last']) for r in ideas}
                self.assertEqual(len(ideas),len(used))
                self.assertTrue(used.isdisjoint((r['first'],r['last']) for r in features))
            self.assertEqual(len(set(r[0] for r in notes)),len(notes))
            for k,word,*_ in notes:
                self.assertIn(k,range(1,scenes+1))
                self.assertIn(HAN.sub('',word),speech)

    def test_count_scenes(self):
        reel=[dict(i=-1)]+[dict(i=i,k=i+1,last=i,card=False,kind='words',start=1+i*i) for i in range(10)]+[dict(i=205)]
        notes=[dict(first=i,last=i,name='试验',idea=str(i)) for i in range(9)]
        self.assertEqual(count(reel,[])['special'],0)
        self.assertEqual(count(reel,notes[:-1])['special'],8)
        with self.assertRaises(ValueError):count(reel,notes)
        self.assertEqual(count(reel,notes,archive=True)['special'],9)
        with self.assertRaises(ValueError):count(reel,notes[:-1],archive=True)
        with self.assertRaises(ValueError):count(reel,notes[1:7]+[notes[1]])
        with self.assertRaises(ValueError):count(reel,[dict(notes[0],last=2)])
        # 17/20 正好为上限，18/20 超标。
        reel[11:11]=[dict(i=i,k=i+1,last=i,card=False,kind='words',start=1+i*i) for i in range(10,20)]
        notes=[dict(first=i,last=i,name='试验',idea=str(i)) for i in range(18)]
        self.assertEqual(count(reel,notes[:17])['percent'],85)
        with self.assertRaises(ValueError):count(reel,notes)

    def test_full_scenes(self):
        for ep in PROGRAMS:
            p=path(ep)
            plans=json.loads((p/'大巧思.json').read_text())
            rows=json.loads((p/'timing.json').read_text())
            scenes=[]
            for plan in plans:
                a=next(c['s'] for c in rows if c['i']==plan['first'])
                b=next(c['s'] for c in rows if c['i']>plan['last'])
                scenes.append(dict(i=plan['first'],last=plan['last'],start=a,end=b-a,kind='sequence'))
            bind(ep,scenes,rows,required=True)
            self.assertEqual(len(scenes),2)
            self.assertLess(scenes[0]['last'],scenes[1]['i'])
            for row in scenes:
                times=list(row['illustration']['marks'].values())
                self.assertTrue(all(0<=t<row['end'] for t in times))
                self.assertEqual(times,sorted(times))
            for row in scenes:del row['illustration']
            scenes[0]['accent']={'token':'重复'}
            with self.assertRaises(ValueError):bind(ep,scenes,rows,required=True)
            self.assertTrue(all(note[2] in ('线','圈') for note in parse_notes(ep)))

    def test_explanations(self):
        for ep in SIX_EIGHT:
            plans=read(path(ep)/'大巧思.json')
            cues=read(path(ep)/'timing.json')
            scenes=[]
            for plan in plans:
                a=next(c['s'] for c in cues if c['i']==plan['first'])
                b=next(c['s'] for c in cues if c['i']>plan['last'])
                scenes.append(dict(i=plan['first'],last=plan['last'],start=a,end=b-a,kind='sequence'))
            bind(ep,scenes,cues,required=True)
            for plan,scene in zip(plans,scenes):
                art=scene['illustration']
                self.assertEqual(len(plan.get('notes',[])),len(art.get('notes',[])))
                offset=0
                for note in art.get('notes',[]):
                    self.assertAlmostEqual(note['start'],art['marks'][note['from']])
                    stop=art['marks'][note['to']] if 'to' in note else scene['end']
                    self.assertAlmostEqual(note['stop'],stop)
                    self.assertGreaterEqual(note['start'],offset)
                    self.assertGreaterEqual(stop-note['start'],max(2,len(note['text'])/5))
                    self.assertTrue(note['text'].strip())
                    self.assertLessEqual(note['y'],747)
                    offset=stop

    def test_audio_and_captions(self):
        for ep in NEXT_TWO + SIX_SEVEN + SIX_EIGHT + (44,45,46):
            folder=path(ep)
            rows=read(folder/'timing.json')
            cfg=read(folder/'口播.json')
            edits=read(folder/'edits.json')
            self.assertTrue(edits['hum'])
            self.assertEqual(len(spec(ep)['cues']),1+rows[-1]['i'])
            self.assertEqual(len(edits.get('source_takes',[])),len(cfg.get('source_takes',[])))
            # 片头、分段停顿、尾音和字幕沿用同一时钟。
            total=edits['lead']+edits['stop']-sum(b-a for a,b in edits['cuts'])
            self.assertAlmostEqual(total-.28,rows[-1]['e'],places=3)
            self.assertTrue(all(r['s'] <= r['words'][0] <= r['words'][-1] < r['e']
                                and r['words']==sorted(r['words']) for r in rows))
            self.assertTrue(all(r['e']<=n['s'] for r,n in zip(rows,rows[1:])))
            expected=''.join(f"{i}\n{stamp(r['s'])} --> {stamp(r['e'])}\n{r['t']}\n\n"
                             for i,r in enumerate(rows,1))
            self.assertEqual(srt(ep).read_text().strip(),expected.strip())
            self.assertEqual(len(cfg['retake_words']),len(cfg['repairs']))
            for no,offsets in cfg['retake_words'].items():
                plan=read(folder/f'补读{no}.json')
                actual=[(ch,round(t-plan['start'],3)) for r in rows
                        for ch,t in zip(HAN.sub('',r['t']),r['words'])
                        if plan['start']<=t<plan['end']]
                self.assertEqual(''.join(ch for ch,_ in actual),HAN.sub('',plan['text']))
                self.assertEqual([t for _,t in actual],offsets)

    def test_new_chapter_labels(self):
        # 编号按收到录音的顺序，章节名按实录。不要把第六章下误列为第八章。
        registry=read(Path('卷二/sources.json'))
        for ep,filename,label in [
                (40,'2-6-2.mp3','卷二第六章中'), (41,'2-7.mp3','卷二第七章'),
                (42,'2-6-3.mp3','卷二第六章下'), (43,'2-8.mp3','卷二第八章')]:
            self.assertEqual(registry[str(ep)]['input'],filename)
            self.assertTrue(spec(ep)['title'].startswith(label+' · '))
            self.assertTrue(srt(ep).stem.startswith(label+'-'))
            self.assertEqual(len(read(path(ep)/'大巧思.json')),2)
            for c in spec(ep)['cues']:
                self.assertEqual(c['sub'].replace('|',''),c['say'])

    def test_curves(self):
        for key in INK:
            self.assertGreater(sum(len(points) for _,points in pen(key)),20)

    def test_readback(self):
        log='远端一致 甲.mp4 45 70\n远端一致 甲.mp4 0 45\n'
        coverage(log+log,'甲.mp4',70)
        with self.assertRaises(ValueError):coverage(log.replace('45 70','46 70'),'甲.mp4',70)
        with self.assertRaises(ValueError):coverage(log,'乙.mp4',70)
        with self.assertRaises(ValueError):coverage(log,'甲.mp4',71)


if __name__=='__main__':
    unittest.main()
