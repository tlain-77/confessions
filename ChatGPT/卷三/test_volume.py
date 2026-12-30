"""只检查提交到版本库的材料。无需取得音色、录音或成片。"""
from pathlib import Path
import sys
import unittest
import re

ROOT = Path(__file__).resolve().parents[1]
sys.path[:0] = [str(ROOT / '卷一'), str(ROOT / '卷二')]
from common import THIRD, path, read, spec, srt, volume, cache_root
from prepare import timeline
from progress import update_row
from 大巧思 import PROGRAMS, bind


class VolumeThree(unittest.TestCase):
    def test_inventory(self):
        data = read(Path('卷三/sources.json'))
        self.assertEqual([data[str(ep)]['input'] for ep in THIRD], [
            '3-0-导论.mp3', '3-1.mp3', '3-2-1.mp3', '3-2-2.mp3', '3-2-3.mp3'])
        self.assertEqual(len(set(x['sha256'] for x in data.values())), 5)
        for ep in THIRD:
            self.assertEqual(volume(ep), Path('卷三'))
            self.assertEqual(cache_root(ep), Path('.work/book3'))

    def test_timing_and_art(self):
        for ep in THIRD:
            with self.subTest(ep=ep):
                timeline(ep)
                base = path(ep)
                title = spec(ep)['title']
                self.assertTrue(title.startswith('卷三'))
                self.assertEqual(srt(ep).stem, title.replace(' · ', '-'))
                self.assertEqual(len(list(base.glob('*.srt'))), 1)
                self.assertTrue((base/'notes.md').read_text().startswith('# '+title))
                rows = read(base/'timing.json')
                features = read(base/'大巧思.json')
                cues = read(base/'口播.json')
                self.assertEqual(len(cues['retake_words']), len(cues['repairs']))
                for k, offsets in cues['retake_words'].items():
                    take = read(base/f'补读{k}.json')
                    marked = [(c, round(t-take['start'], 3)) for r in rows
                              for c,t in zip(re.sub('[^一-鿿]', '', r['t']), r['words'])
                              if take['start'] <= t < take['end']]
                    self.assertEqual(''.join(c for c,_ in marked), re.sub('[^一-鿿]', '', take['text']))
                    self.assertEqual([t for _,t in marked], offsets)
                self.assertEqual(len(features), 2)
                self.assertEqual(len(set(PROGRAMS[ep])), 2)
                self.assertLess(features[0]['last'], features[1]['first'])
                other = read(base/'创意.json')
                art = []
                for item in features:
                    self.assertTrue((Path('卷二/大巧思')/(item['id']+'.py')).is_file())
                    self.assertTrue(all(d['last'] < item['first'] or d['first'] > item['last']
                                        for d in other))
                    a = next(r['s'] for r in rows if r['i'] == item['first'])
                    b = next(r['s'] for r in rows if r['i'] > item['last'])
                    art.append(dict(i=item['first'], last=item['last'], kind='sequence',
                                    start=a, end=b-a))
                bind(ep, art, rows, required=True)
                for scene in art:
                    notes = scene['illustration'].get('notes', [])
                    until = 0
                    for note in notes:
                        self.assertGreaterEqual(note['start'], until)
                        self.assertGreaterEqual(note['stop']-note['start'], max(2, len(note['text'])/5))
                        until = note['stop']

    def test_guide(self):
        guide = Path('卷三/README.md').read_text()
        for ep in THIRD:
            with self.subTest(ep=ep):
                base = path(ep)
                notes = (base/'notes.md').read_text().split('## 逐场顺序', 1)[1]
                scenes = re.findall(r'^\| (\d+) \| (\d\d:\d\d) \| .*? \| (.*?) \|', notes, re.M)
                self.assertTrue(scenes)
                self.assertEqual([int(s[0]) for s in scenes], list(range(1, len(scenes)+1)))
                features = [s[1] for s in scenes if s[2] == '全幅插画']
                self.assertEqual(len(features), 2)
                count = len(read(base/'创意.json'))
                self.assertLessEqual(100*count, 85*len(scenes))
                chapter = spec(ep)['title'].split(' · ')[0].removeprefix('卷三')
                n = len(read(base/'timing.json'))
                self.assertIn(
                    f'| {chapter} | {len(scenes)} | {count}（{count/len(scenes):.2%}） | '
                    f'{n} | {features[0]} | {features[1]} |', guide)

    def test_one_progress_row(self):
        for ep in THIRD:
            title = spec(ep)['title'].split(' · ', 1)[1]
            row = f'| 篇目 | [{title}](卷三/{ep}/notes.md) | 20:30 | 已排队，预计 19:30 |\n'
            doc = '其他章节\n'+row+'保留其他人的改动\n'
            meta = dict(seconds=1171.1, bytes=1024000024)
            updated = update_row(doc, ep, title, meta)
            self.assertEqual(updated, doc.replace('已排队，预计 19:30',
                '已发布并回读校验，19:31，1,024,000,024 字节'))
            self.assertEqual(update_row(updated, ep, title, meta), updated)
            for conflict in (doc+row, doc.replace('已排队，','另有备注，'), doc.replace('卷三/', '卷二/')):
                with self.assertRaises(ValueError):
                    update_row(conflict, ep, title, meta)


if __name__ == '__main__':
    unittest.main()
