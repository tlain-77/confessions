"""核对场数取整、旁注与字头映射，以及回读区间的完整性。"""
from pathlib import Path
import json
import sys
import unittest

sys.path.insert(0,str(Path(__file__).resolve().parent))
from audit import count
from margin import INK, parse_notes, pen, HAN
from verify import coverage
from 大巧思 import bind, PROGRAMS


class Editions(unittest.TestCase):
    def test_plans(self):
        for ep,scenes,special in [(30,99,84),(31,99,84),(32,100,85),(33,109,93),
                                  (34,102,20),(35,110,22),(36,110,15),(37,110,19)]:
            p=Path('卷二')/str(ep)
            ideas=json.loads((p/'创意.json').read_text())
            cues=json.loads((p/'timing.json').read_text())
            speech=HAN.sub('',''.join(cue['t'] for cue in cues))
            notes=list(parse_notes(ep))
            self.assertEqual(len(ideas)+len(notes),special)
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
            p=Path('卷二')/str(ep)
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
