"""用临时工程、假脚本测试队列。无需素材，不启动真实渲染器。"""
import json
import os
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile
import time
import unittest

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'v2'))
from names import TITLE, directory

DIRECT = """
from pathlib import Path
import sys, time

ep, step = sys.argv[1:]
with Path("steps").open("a") as f:
    print(step, file=f)
if step == "render":
    print("0  0  img  30.00s   6.00fps", flush=True)
    for _ in range(250):
        if not Path("wait").exists():
            break
        time.sleep(.04)
    else:
        raise RuntimeError("timeout")
if step == "assemble" and Path("fail").exists():
    sys.exit(4)
"""
PARTS = """
import sys
from names import directory, part
ep = int(sys.argv[1])
for i in range(1,5):
    (directory(ep) / part(ep, i)).write_text("part")
"""
JOIN = """
import sys
from names import directory
(directory(int(sys.argv[1])) / "join.txt").write_text("verified")
"""


class Jobs(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.root = Path(tmp.name) / 'ChatGPT'
        for d in ('v4', 'v2', 'ep28', '.work/v2/libs', '.work/v2/fonts', '.work/v4/28',
                  '.work/v4/29', '.work/ep28', 'node_modules', '../video'):
            (self.root / d).mkdir(parents=True)
        for f in ('v4/jobs.py', 'v2/names.py'):
            shutil.copyfile(ROOT / f, self.root / f)
        for script, content in [('v4/direct.py', DIRECT), ('v2/parts.py', PARTS), ('v2/join.py', JOIN)]:
            (self.root / script).write_text(content)
        for ep in (28, 29):
            subdir = self.root / ('ep28' if ep == 28 else 'v2')
            (subdir / (TITLE[ep] + '.srt')).write_text(TITLE[ep])
            (self.root / f'.work/v4/{ep}/verified.m4a').write_text('old')
            (self.root / ('ep28/timing.json' if ep == 28 else 'timing.json')).write_text('[{"e":53.4}]')
        (self.root / 'new.wav').write_text('new')
        (self.root / '.work/ep28/mix.wav').write_text('default')
        ff = self.root / 'ffmpeg'
        ff.write_text('#!/bin/sh\necho decode >> steps\n')
        ff.chmod(0o700)
        probe = self.root / 'ffprobe'
        probe.write_text('#!/bin/sh\necho 60.000\n')
        probe.chmod(0o700)
        self.env = dict(os.environ, PATH=str(self.root) + os.pathsep + os.environ['PATH'])

    def cli(self, *args, fail=False):
        p = subprocess.run([sys.executable, 'v4/jobs.py', *args], cwd=self.root, env=self.env,
                           text=True, capture_output=True, timeout=10)
        self.assertEqual(p.returncode != 0, fail, p.stdout + p.stderr)
        return p.stdout

    def poll(self, match=lambda status: not status['active']):
        for _ in range(100):
            status = json.loads(self.cli('status', '--json'))
            if match(status):
                return status['jobs']
            time.sleep(.04)
        self.fail(str(status))

    def test_versions(self):
        self.cli('add', '28', '29', '--mix', 'new.wav', fail=True)
        self.cli('add', '28', '29')
        self.cli('add', '28')
        self.cli('add', '28', '--mix', 'new.wav', fail=True)
        self.cli('add', '28', '--mix', 'new.wav', '--new')
        a, b, c = self.poll()
        self.assertEqual(Path(a['audio']).read_text(), 'default')
        self.assertEqual(Path(b['audio']).read_text(), 'old')
        out = Path(c['output'])
        self.assertNotEqual(a['output'], c['output'])
        self.assertEqual((out / '.work/ep28/mix.wav').read_text(), 'new')
        self.assertFalse((out / '.work/v4/28/verified.m4a').exists())
        for key in ('.work/v2/libs', '.work/v2/fonts', 'node_modules', '../video'):
            self.assertTrue((out / key).samefile(self.root / key))
        (self.root / 'new.wav').write_text('changed')
        self.cli('start')
        a, b, c = self.poll()
        self.assertEqual([a['state'], b['state'], c['state']], ['ready', 'ready', 'failed'])
        self.assertIn('混音文件已变化', c['error'])

    def test_wrong_track(self):
        self.cli('add', '28', '--mix', 'new.wav')
        self.cli('add', '29')
        a, b = self.poll()
        out = Path(a['output'])
        track = out / '.work/v4/28/verified.m4a'
        track.parent.mkdir(parents=True)
        track.write_text('unexpected')
        (self.root / 'ffprobe').write_text('#!/bin/sh\ncase "$PWD" in *-29/ChatGPT) echo 1;; *) echo 60;; esac\n')
        self.cli('start')
        a, b = self.poll()
        self.assertIn('合成音轨与入队时不同', a['error'])
        self.assertIn('与分镜', b['error'])
        self.assertFalse((Path(b['output']) / 'steps').exists())

    def test_resume(self):
        self.cli('add', '28', '--mix', 'new.wav')
        self.cli('add', '29')
        first, second = self.poll()
        out = Path(first['output'])
        for key in ('wait', 'fail'):
            (out / key).touch()
        self.cli('start')
        jobs = self.poll(lambda s: '50.0%' in s['jobs'][0]['progress'])
        self.assertEqual(jobs[1]['state'], 'queued')
        self.assertIn('无需重复启动', self.cli('start'))
        (out / 'wait').unlink()
        a, b = self.poll()
        self.assertEqual([a['state'], a['stage'], b['state']], ['failed', 'assemble', 'ready'])
        (out / 'fail').unlink()
        self.cli('retry', '28')
        # 模拟关机发生在某个阶段中间。
        state = out.parent / 'state.json'
        job = json.loads(state.read_text())
        job['state'] = 'running'
        state.write_text(json.dumps(job))
        self.assertIn('已中断', self.cli('status'))
        self.cli('start')
        a, b = self.poll()
        self.assertEqual([a['state'], b['state']], ['ready', 'ready'])
        self.assertIn('待发布', self.cli('status'))
        self.assertEqual((out / 'steps').read_text().splitlines(),
                         ['prove', 'render', 'assemble', 'assemble', 'compact', 'check', 'decode', 'decode'])
        self.assertEqual((out / directory(28) / (TITLE[28] + '.srt')).read_text(), TITLE[28])
        self.assertFalse((self.root / '成片').exists())


if __name__ == '__main__':
    unittest.main()
