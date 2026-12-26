"""仅测试等长接回、字幕定位与保护条件，使用合成的短测试信号。"""
import json
import tempfile
import unittest
from pathlib import Path
import numpy as np
import soundfile as sf
if __package__:
    from . import retake, captions
else:
    import retake, captions


class Repair(unittest.TestCase):
    def setUp(self):
        tmp=tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.root=Path(tmp.name)
        self.voice=self.root/'source.wav'
        self.out=self.root/'copy.wav'
        self.samples=np.random.default_rng(22).integers(-10000,10000,96000,dtype=np.int32)*256
        sf.write(self.voice,self.samples,48000,format='WAVEX',subtype='PCM_24')

    def patch(self,t):
        folder=self.root/str(t)
        folder.mkdir()
        piece=folder/'patch.wav'
        sf.write(piece,np.zeros(24000),48000,subtype='PCM_24')
        record=dict(plan=dict(start=t,end=t+.5,text='测试'),source_sha256=retake.digest(self.voice),
                    patch_sha256=retake.digest(piece))
        (folder/'draft.json').write_text(json.dumps(record))
        return folder

    def test_two(self):
        a,b=self.patch(.25),self.patch(1)
        retake.apply(self.voice,[b,a],self.out)
        fixed=self.samples.copy()
        fixed[12000:36000]=fixed[48000:72000]=0
        np.testing.assert_array_equal(sf.read(self.out,dtype='int32')[0],fixed)
        np.testing.assert_array_equal(sf.read(self.voice,dtype='int32')[0],self.samples)
        with self.assertRaises(ValueError):
            retake.apply(self.voice,[a],self.out)

    def test_wrong_track_and_overlap(self):
        a,b=self.patch(.25),self.patch(.55)
        with self.assertRaises(ValueError):
            retake.apply(self.voice,[a,b],self.out)
        (a/'patch.wav').write_bytes(b'changed')
        with self.assertRaises(ValueError):
            retake.apply(self.voice,[a],self.out)
        self.assertFalse(self.out.exists())

    def test_caption(self):
        p=self.root/'ep28'
        p.mkdir()
        timing=p/'timing.json'
        timing.write_text('[{"t":"甲乙","s":1,"e":2,"words":[1,1.3]}]')
        srt=p/'test.srt'
        srt.write_text('1\n00:00:01,000 --> 00:00:02,000\n甲乙\n')
        patch=p/'captions.json'
        def run(words):
            patch.write_text(json.dumps(dict(episode=28,changes=[dict(number=1,before='甲乙',after='甲丙丁',words=words)])))
            return captions.update(self.root,28,srt,patch)
        with self.assertRaises(ValueError):
            run([1,1.2])
        with self.assertRaises(ValueError):
            run([1,1.2,2])
        self.assertEqual(run([1,1.2,1.6]),[1])
        self.assertIn('甲丙丁',srt.read_text())
        self.assertEqual(json.loads(timing.read_text())[0]['words'],[1,1.2,1.6])
