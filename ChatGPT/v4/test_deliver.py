"""在临时目录模拟待发布任务、两地仓库和下载校验。"""
import base64
import gzip
import hashlib
import json
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile
import unittest

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'v2'))
from names import TITLE, directory, dist, part


class Delivery(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.root = Path(tmp.name)
        for name in ('v4/jobs.py', 'v4/deliver.py', 'v2/names.py'):
            (self.root / name).parent.mkdir(exist_ok=True)
            shutil.copyfile(ROOT / name, self.root / name)
        task = self.root / '.work/queue/runs/123-28'
        source = task / 'ChatGPT'
        self.folder = source / directory(28)
        self.folder.mkdir(parents=True)
        self.state = task / 'state.json'
        self.state.write_text(json.dumps(dict(id=task.name, episode=28, title=TITLE[28],
                                              state='ready', stage='done')))
        info = dict(version=1, filename=dist(28).name, files=[])
        for i in range(1, 5):
            p = self.folder / part(28, i)
            data = str(i).encode()
            p.write_bytes(data)
            info['files'].append(dict(name=p.name, bytes=len(data), sha256=hashlib.sha256(data).hexdigest()))
        (self.folder / 'join.txt').write_bytes(base64.b64encode(gzip.compress(json.dumps(info).encode())))
        (self.folder / (TITLE[28] + '.srt')).write_text('字幕')
        (self.folder / 'ignore.txt').write_text('额外文件')
        (source / 'master').mkdir()
        self.name = TITLE[28] + '（第四版高清）'
        (source / 'master' / (self.name + '.mp4')).write_text('高清')
        self.git = self.root / 'gh' / directory(28)
        self.ms = self.root / 'ms/ChatGPT'
        self.args = ['123-28', '--github-dir', 'gh', '--modelscope-dir', 'ms']

    def cli(self, *args, fail=False):
        p = subprocess.run([sys.executable, '-B', 'v4/deliver.py', *args], cwd=self.root,
                           capture_output=True, text=True, timeout=10)
        self.assertEqual(fail, p.returncode != 0, p.stdout + p.stderr)
        return p.stdout + p.stderr

    def test_publish_and_verify(self):
        self.assertEqual(self.cli().count('字节'), 8)
        self.cli(*self.args, '--verify-only', fail=True)
        self.assertFalse(self.git.exists())
        self.cli(*self.args)
        self.assertEqual({p.name for p in self.git.iterdir()},
                         {part(28, i) for i in range(1, 5)} | {'join.txt', TITLE[28] + '.srt'})
        self.assertEqual({p.name for p in self.ms.iterdir()}, {self.name + ext for ext in ('.mp4', '.srt')})
        self.assertEqual(self.cli(*self.args, '--verify-only').count('SHA-256 一致'), 8)
        self.assertEqual((self.ms / (self.name + '.srt')).read_text(), '字幕')

    def test_refuse_conflicts(self):
        self.ms.mkdir(parents=True)
        conflict = self.ms / (self.name + '.srt')
        conflict.write_text('旧版')
        (self.ms / 'other').write_text('保留')
        self.cli(*self.args, fail=True)
        self.assertFalse(self.git.exists())
        self.assertEqual(conflict.read_text(), '旧版')
        self.cli(*self.args, '--replace')
        self.assertEqual((self.ms / 'other').read_text(), '保留')
        conflict.write_text('差异')
        self.cli(*self.args, '--verify-only', fail=True)
        self.assertEqual(conflict.read_text(), '差异')

    def test_invalid_source(self):
        self.cli('--github-dir', 'gh', fail=True)
        self.cli('missing', '--github-dir', 'gh', fail=True)
        (self.folder / part(28, 1)).write_text('损坏')
        self.assertIn('整讲索引和分段不符', self.cli(*self.args, fail=True))
        self.state.write_text(self.state.read_text().replace('ready', 'running'))
        self.assertIn('尚未完成', self.cli(*self.args, fail=True))
        self.assertFalse(self.git.exists())


if __name__ == '__main__':
    unittest.main()
