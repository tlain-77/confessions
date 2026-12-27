"""在临时 Git 仓库中测试同名发布保护，无网络、凭据、LFS 上传或真实媒体。"""
import hashlib
import json
import os
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest
from unittest.mock import patch

sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'卷一'))
from publish import stage_files, name, spec


def pointer(h):
    return f'version https://git-lfs.github.com/spec/v1\noid sha256:{h}\nsize 123\n'.encode()


class ReplaceTests(unittest.TestCase):
    def git(self,*args,data=None):
        return subprocess.check_output(
            ['git','-c','user.name=Test','-c','user.email=test@example.invalid',*map(str,args)],
            cwd=self.repo,env={'PATH':os.defpath,'HOME':str(self.base),'GIT_CONFIG_NOSYSTEM':'1'},input=data)

    def setUp(self):
        tmp=tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.base=Path(tmp.name)
        self.repo=self.base/'repo'
        self.repo.mkdir()
        self.git('init','-q','-b','master')
        self.movie=Path('卷二')/(name(30)+'.mp4')
        self.sub=self.movie.with_suffix('.srt')
        self.text=b'1\n'
        self.old=pointer('1'*64)
        self.new=pointer('2'*64)
        (self.repo/'卷二').mkdir()
        (self.repo/self.movie).write_bytes(self.old)
        (self.repo/self.sub).write_bytes(self.text)
        self.git('add','.')
        self.git('commit','-qm','initial')
        self.git('update-ref','refs/remotes/origin/master','HEAD')
        self.archive=self.base/'initial'
        record=self.archive/'30'/'published'
        record.parent.mkdir(parents=True)
        self.rev=self.git('rev-parse','HEAD').decode().strip()
        record.write_text(json.dumps(dict(
            title='忏悔录 · '+spec(30)['title'],revision=self.rev,sha256='1'*64,
            bytes=123,subtitle_sha256=hashlib.sha256(self.text).hexdigest())))
        config=patch.dict(os.environ,{'BOOK2_PREVIOUS':str(self.archive)})
        config.start()
        self.addCleanup(config.stop)

    def stage(self,ep=30,subtitle=None):
        return stage_files(ep,self.repo,self.git,self.movie,self.new,
                           self.text if subtitle is None else subtitle)

    def test_only_pointer_changes_and_both_retries_work(self):
        self.stage()
        self.assertEqual(self.git('diff','--cached','--name-only','-z'),str(self.movie).encode()+b'\0')
        self.assertEqual((self.repo/self.movie).read_bytes(),self.new)
        self.git('commit','-qm','revised')
        self.stage()  # 本地已经提交，远端仍是旧版
        self.assertEqual(self.git('status','--porcelain'),b'')
        del os.environ['BOOK2_PREVIOUS']
        with self.assertRaises(FileExistsError):self.stage()
        self.git('update-ref','refs/remotes/origin/master','HEAD')
        self.stage()  # 远端也是新版，仅需重新回读
        self.assertEqual(self.git('show','HEAD^:'+str(self.movie)),self.old)
        self.assertEqual(self.git('show','HEAD:'+str(self.sub)),self.text)
        self.assertEqual(self.git('status','--porcelain'),b'')

    def test_no_other_episodes_or_missing_authority(self):
        for ep in (25,26,27,31,32,33):
            with self.subTest(ep=ep),self.assertRaises((FileExistsError,ValueError)):
                self.stage(ep)
        del os.environ['BOOK2_PREVIOUS']
        with self.assertRaises(FileExistsError):self.stage()
        self.assertEqual(self.git('status','--porcelain'),b'')

    def test_bad_record_or_different_subtitle(self):
        with self.assertRaises(FileExistsError):self.stage(subtitle=b'2\n')
        record=self.archive/'30'/'published'
        original=json.loads(record.read_text())
        for key,value in [('bytes',321),('sha256','0'*64),('title','wrong'),
                          ('subtitle_sha256','0'*64),('revision','master')]:
            record.write_text(json.dumps({**original,key:value}))
            with self.subTest(key=key),self.assertRaises(ValueError):self.stage()
        record.unlink()
        with self.assertRaises(FileNotFoundError):self.stage()
        self.assertEqual(self.git('status','--porcelain'),b'')

    def test_changed_remote_not_hidden_by_pending_commit(self):
        (self.repo/self.movie).write_bytes(pointer('3'*64))
        self.git('commit','-qam','different')
        self.git('update-ref','refs/remotes/origin/master','HEAD')
        (self.repo/self.movie).write_bytes(self.new)
        self.git('commit','-qam','pending')
        with self.assertRaises(ValueError):self.stage()
        self.assertEqual(self.git('status','--porcelain'),b'')

    def test_missing_old_pair_and_fresh_last_episode(self):
        self.git('rm','-q',self.sub)
        self.git('commit','-qm','removed')
        self.git('update-ref','refs/remotes/origin/master','HEAD')
        with self.assertRaises(ValueError):self.stage()
        self.movie=Path('卷二')/(name(33)+'.mp4')
        self.stage(33)
        self.assertEqual((self.repo/self.movie).read_bytes(),self.new)
        self.assertEqual((self.repo/self.movie.with_suffix('.srt')).read_bytes(),self.text)


if __name__=='__main__':
    unittest.main()
