"""核对场数取整、旁注与字头映射，以及回读区间的完整性。"""
from pathlib import Path
import json
import sys
import unittest

sys.path.insert(0,str(Path(__file__).resolve().parent))
from audit import count
from margin import INK, parse_notes, pen, HAN
from verify import coverage


class Editions(unittest.TestCase):
    def test_plans(self):
        for ep,scenes,special in [(30,99,84),(31,99,84),(32,100,85),(33,109,93)]:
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
        self.assertEqual(count(reel,notes)['special'],9)
        with self.assertRaises(ValueError):count(reel,notes[:-1])
        with self.assertRaises(ValueError):count(reel,notes[1:]+[notes[1]])
        with self.assertRaises(ValueError):count(reel,notes[1:]+[dict(notes[0],last=2)])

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
