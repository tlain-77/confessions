"""在独立的临时词典里校正《项脊轩志》的“脊”。不修改已安装的模型或原始录音。"""
import argparse
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path[:0] = [str(ROOT), str(ROOT / '卷一'), str(ROOT / '.work/audio/libs')]
from common import path, read, work
from v4 import retake


def prepare(source, target):
    lex = source / retake.MODEL
    new = target / retake.MODEL
    new.mkdir()
    for entry in lex.iterdir():
        dst = new / entry.name
        if entry.name != 'lexicon.txt':
            dst.symlink_to(entry.resolve())
            continue
        lines = entry.read_text().splitlines()
        lines = ['脊 j0 i3' if row.split()[:1] == ['脊'] else row
                 for row in lines if row.split()[:1] != ['项脊轩志']]
        lines.append('项脊轩志 x0 iang4 j0 i3 x0 uan1 zh0 i4')
        dst.write_text('\n'.join(lines)+'\n')
    (target / retake.VOCODER).symlink_to((source / retake.VOCODER).resolve())


if __name__ == '__main__':
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument('--models', type=Path, required=True)
    args = cli.parse_args()
    plan = path(40) / '补读4.json'
    info = read(plan)
    assert info['text'] == '项脊轩志'
    with tempfile.TemporaryDirectory() as folder:
        prepare(args.models, Path(folder))
        retake.draft(work(40) / 'clean.wav', plan, work(40) / plan.stem,
                     Path(folder), info['speed'], 12)
