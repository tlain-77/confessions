"""从 ChatGPT 目录执行 python3 -m unittest v4.test_voice_clean。"""
import json
from pathlib import Path
import tempfile
import unittest

import numpy as np
import soundfile as sf

if __package__:
    from .voice_clean import BLOCK, PEAK_LIMIT, SR, clean
else:
    from voice_clean import BLOCK, PEAK_LIMIT, SR, clean


class VoiceCleanTests(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.root = Path(tmp.name)
        self.voice = self.root / '原声.wav'
        self.target = self.root / '修复.wav'
        self.report = self.root / '记录.json'

    def write(self, samples, rate=SR):
        sf.write(self.voice, samples, rate, subtype='PCM_24')

    def rendered(self, **kwargs):
        stats = clean(self.voice, self.target, self.report, **kwargs)
        self.assertEqual(stats, json.loads(self.report.read_text(encoding='utf8')))
        y, rate = sf.read(self.target)
        self.assertEqual(rate, SR)
        self.assertEqual(y.shape, (sf.info(self.voice).frames,))
        self.assertEqual(sf.info(self.target).subtype, 'PCM_24')
        return y, stats

    def test_isolated_click_and_protections(self):
        x = np.zeros(SR)
        points = [SR//5, 2*SR//5, 3*SR//5, 4*SR//5]
        # 模拟几个短促的高频突起。
        for p in points:
            x[p-2:p+3] = [.02, -.1, .35, -.15, .04]
        self.write(x)
        before = self.voice.read_bytes()
        timing = self.root / 'timing.json'
        timing.write_text('[{"s":0.52, "words":[0.84]}]', encoding='utf8')
        options = dict(timing=timing, exclude=[(.401, .408)], profile='clicks')
        scan = clean(self.voice, None, self.root/'scan.json', scan_only=True, **options)
        self.assertEqual(scan['candidate_count'], 1)
        self.assertEqual(scan['repair_count'], 0)
        self.assertEqual(scan['events'][0]['action'], 'candidate')
        self.assertFalse(self.target.exists())
        y, stats = self.rendered(**options)
        self.assertEqual(stats['repair_count'], 1)
        self.assertEqual([ev['reason'] for ev in stats['events']],
                         ['isolated', 'excluded', 'word_onset', 'word_onset'])
        self.assertLess(abs(y[points[0]]), .03)
        self.assertEqual(before, self.voice.read_bytes())
        original, _ = sf.read(self.voice)
        keep = abs(np.arange(SR) - points[0]) > 72
        np.testing.assert_array_equal(original[keep], y[keep])

    def test_cross_block_click_is_repaired_once(self):
        x = np.zeros(BLOCK + SR//2 + 19)
        x[BLOCK-1:BLOCK+2] = [-.12, .36, -.12]
        self.write(x)
        y, stats = self.rendered(profile='clicks')
        self.assertEqual(stats['repair_count'], 1)
        self.assertEqual(stats['events'][0]['sample'], BLOCK)
        self.assertLess(np.abs(y).max(), .03)

    def test_voiced_and_fricative_context(self):
        x = .14 * np.sin(2*np.pi*156*np.arange(SR)/SR)
        x[SR//2:] = np.random.default_rng(41).normal(0, .06, SR//2)
        x[SR//4] += .4
        self.write(x)
        y, stats = self.rendered(profile='clicks')
        self.assertEqual(stats['repair_count'], 0)
        self.assertIn('speech_or_noise', {ev['reason'] for ev in stats['events']})
        np.testing.assert_array_equal(y, sf.read(self.voice)[0])

    def test_processed_peak_and_sync(self):
        x = .98 * np.sin(2*np.pi*200*np.arange(SR + 7)/SR)
        x[:500] = 0
        self.write(x)
        y, stats = self.rendered()
        self.assertLessEqual(np.max(np.abs(y)), PEAK_LIMIT + 2e-5)
        self.assertAlmostEqual(stats['output_peak_dbfs'], -2.5, places=1)
        self.assertGreater(abs(y[500]), .1)
        np.testing.assert_array_equal(y[:500], np.zeros(500))

    def test_raw_silence(self):
        self.write(np.zeros(SR + 13))
        y, stats = self.rendered(profile='raw')
        self.assertEqual(stats['gain_db'], 0)
        self.assertIsNone(stats['active_rms_dbfs'])
        self.assertFalse(y.any())

    def test_invalid_inputs_or_existing_file(self):
        for x, rate in [(np.zeros((SR, 2)), SR), (np.zeros(SR), 44100), (np.zeros(0), SR)]:
            self.write(x, rate)
            with self.assertRaises(ValueError):
                clean(self.voice, self.target, self.report)
        self.write(np.zeros(SR))
        for region in [(-1, .5), (0, 1.1), (.7, .6), (.1, float('nan'))]:
            with self.assertRaises(ValueError):
                clean(self.voice, self.target, self.report, exclude=[region])
        with self.assertRaises(ValueError):
            clean(self.voice, self.target, self.target)
        with self.assertRaises(FileExistsError):
            clean(self.voice, self.voice, self.report)
        with self.assertRaises(FileExistsError):
            clean(self.voice, self.target, self.voice)
        self.assertFalse(self.report.exists())
        self.assertFalse(self.target.exists())


if __name__ == '__main__':
    unittest.main()
