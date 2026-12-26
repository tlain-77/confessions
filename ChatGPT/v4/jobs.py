"""第四版本地制作队列。在 Linux 上串行处理到队列为空，不上传。
在 ChatGPT 目录运行
    python3 v4/jobs.py add 28 29
    python3 v4/jobs.py start
    python3 v4/jobs.py status
    python3 v4/jobs.py retry 28
    python3 v4/jobs.py add 28 --new --mix /path/to/mix.wav

每个任务独立保存在 .work/queue/runs 下。重复 add 保留原进度，--new 创建新版。
机器重启后重新 start。失败任务需 retry 后再 start。输出目录见 status --json。
"""
from pathlib import Path
import argparse
import fcntl
import json
import os
import re
import shutil
import subprocess as sp
import sys
import tempfile
import time

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'v2'))
from names import TITLE, directory, dist, part

Q = ROOT / '.work/queue'
STEPS = dict(prove='检查分镜', render='渲染画面', assemble='合成高清版', compact='压缩发布版',
             check='校验两版并完整解码', parts='导出四段', join='校验整讲还原')
LABELS = dict(queued='排队中', running='处理中', failed='失败', interrupted='已中断', ready='待发布')


def lock(name, wait=False):
    Q.mkdir(parents=True, exist_ok=True)
    file = (Q / (name + '.lock')).open('a')
    try:
        fcntl.flock(file.fileno(), fcntl.LOCK_EX | (0 if wait else fcntl.LOCK_NB))
    except BlockingIOError:
        file.close()
        return None
    return file


def active():
    handle = lock('worker')
    if handle is None:
        return True
    handle.close()
    return False


def folder(job):
    return Q / 'runs' / job['id']


def save(job):
    target = folder(job) / 'state.json'
    tmp = target.with_suffix('.tmp')
    tmp.write_text(json.dumps(job, ensure_ascii=False, indent=2), encoding='utf-8')
    tmp.replace(target)


def records():
    return [json.loads(f.read_text(encoding='utf-8')) for f in sorted((Q / 'runs').glob('*/state.json'))]


def mix_path(ep):
    return Path('.work/ep28/mix.wav' if ep == 28 else '.work/mix.wav')


def stamp(path):
    info = path.stat()
    return [info.st_dev, info.st_ino, info.st_size, info.st_mtime_ns]


def snapshot(ep, mix, dest, captions=None):
    """小文件固定为入队时的版本。字体、画作、JS 依赖和音轨只做链接。"""
    for pattern in ('render.py', 'timing.json', 'stage.js', 'v2/*.py', 'v2/*.cpp',
                    'v2/*.js', 'v2/subs.json', 'ep28/*.js', 'ep28/timing.json',
                    'v4/direct.py', 'v4/script.py', 'v4/compose.py', f'v4/sequence{ep}.js'):
        for source in ROOT.glob(pattern):
            path = dest / source.relative_to(ROOT)
            path.parent.mkdir(parents=True, exist_ok=True)
            shutil.copyfile(source, path)
    (dest.parent / 'video').symlink_to(ROOT.parent / 'video', target_is_directory=True)
    for key in ('node_modules', 'v2/depth', '.work/v2/fonts', '.work/v2/libs', '.work/v3/art'):
        path = dest / key
        path.parent.mkdir(parents=True, exist_ok=True)
        path.symlink_to(ROOT / key, target_is_directory=True)

    srt = Path('ep28' if ep == 28 else 'v2') / (TITLE[ep] + '.srt')
    (dest / directory(ep)).mkdir(parents=True)
    shutil.copyfile(ROOT / srt, dest / directory(ep) / srt.name)
    corrected = []
    if captions:
        if __package__:
            from .captions import update
        else:
            from captions import update
        corrected = update(dest, ep, dest / directory(ep) / srt.name, captions)
        shutil.copyfile(captions, dest.parent / 'captions.json')
    wav = mix_path(ep)
    track = Path(f'.work/v4/{ep}/verified.m4a')
    if mix is not None:
        if mix.suffix.lower() != '.wav':
            raise ValueError('--mix 需要已完成混音的 WAV 文件')
        source, rel = mix.resolve(), wav
    elif (ROOT / wav).is_file():
        source, rel = ROOT / wav, wav
    else:
        source, rel = ROOT / track, track
    if not source.is_file() or not source.stat().st_size:
        raise ValueError(f'第 {ep} 讲没有音轨。请准备 {wav} 或指定 --mix。')
    (dest / rel).parent.mkdir(parents=True, exist_ok=True)
    (dest / rel).symlink_to(source)
    rows = json.loads((dest / ('ep28/timing.json' if ep == 28 else 'timing.json')).read_text())
    return dict(corrected=corrected, audio=str(source), audio_stamp=stamp(source), duration=round(rows[-1]['e'] + 6.6, 3))


def enqueue(ep, mix, new, captions=None):
    if captions and (not new or not mix):
        raise ValueError('--captions 需要同时指定 --mix 和 --new')
    existing = next((j for j in reversed(records()) if j['episode'] == ep), None)
    if existing and not new:
        if mix and (str(mix.resolve()) != existing['audio'] or stamp(mix) != existing['audio_stamp']):
            raise ValueError('已有同讲任务。要用新混音制作另一版，请加 --new。')
        print(f"保留已有任务 {existing['id']}，进度不变。")
        return
    runs = Q / 'runs'
    runs.mkdir(exist_ok=True)
    with tempfile.TemporaryDirectory(dir=Q) as tmp:
        data = snapshot(ep, mix, Path(tmp) / 'ChatGPT', captions)
        job = dict(id=f'{time.time_ns()}-{ep}', episode=ep, title=TITLE[ep], state='queued',
                   stage='prove', error='', **data)
        Path(tmp).rename(folder(job))
        save(job)
    print(f"已加入 {job['id']}　{TITLE[ep]}")


def commands(ep, stage):
    py = [sys.executable, '-u']
    if stage in ('parts', 'join'):
        yield py + [f'v2/{stage}.py', str(ep)]
        return
    yield py + ['v4/direct.py', str(ep), stage]
    if stage == 'check':
        hd = Path('master') / (TITLE[ep] + '（第四版高清）.mp4')
        for path in (hd, dist(ep)):
            yield ['ffmpeg', '-v', 'error', '-nostdin', '-xerror', '-threads', '2',
                   '-i', str(path), '-map', '0:v:0', '-map', '0:a:0', '-f', 'null', '-']


def check_audio(job, out):
    """防止混音时长错误导致长时间渲染后才发现无法合成。"""
    value = sp.check_output(['ffprobe', '-v', 'error', '-select_streams', 'a:0',
                             '-show_entries', 'stream=duration', '-of', 'csv=p=0',
                             job['audio']], cwd=out, text=True).strip()
    if not value or abs(float(value) - job['duration']) > .05:
        raise ValueError(f"音轨时长 {value or '未知'} 秒，与分镜 {job['duration']} 秒不符")


def run(job, fd):
    ep = job['episode']
    out = folder(job) / 'ChatGPT'
    env = os.environ.copy()
    # 断电重跑时保留完整的无声分段，禁止跳过成片校验。
    for key in ('RECYCLE_SHOTS', 'PYTHONOPTIMIZE', 'PYTHONPATH', 'FILM_TEMP'):
        env.pop(key, None)
    env['PYTHONDONTWRITEBYTECODE'] = '1'
    steps = list(STEPS)
    with (folder(job) / 'run.log').open('a', encoding='utf-8') as log:
        try:
            for step in steps[steps.index(job['stage']):]:
                job.update(state='running', stage=step, error='')
                save(job)
                print(time.strftime('%F %T'), STEPS[step], flush=True, file=log)
                if stamp(Path(job['audio'])) != job['audio_stamp']:
                    raise ValueError('混音文件已变化，为防音画错配请使用 add --new。')
                if step == 'prove':
                    check_audio(job, out)
                if step == 'assemble':
                    # 导出器会优先读 verified.m4a。即使有人手动添加了它，也只能用入队的音轨。
                    track = out / f'.work/v4/{ep}/verified.m4a'
                    chosen = track if track.is_file() else out / mix_path(ep)
                    if not chosen.samefile(job['audio']):
                        raise ValueError('合成音轨与入队时不同，请检查任务目录。')
                for cmd in commands(ep, step):
                    sp.run(cmd, cwd=out, env=env, check=True, stdout=log,
                           stderr=sp.STDOUT, stdin=sp.DEVNULL, pass_fds=(fd,))
            target = out / directory(ep)
            clips = [target / part(ep, i) for i in range(1, 5)]
            files = clips + [target / 'join.txt', target / (TITLE[ep] + '.srt')]
            if not all(p.is_file() and p.stat().st_size for p in files):
                raise ValueError('缺少发布分段、字幕或整讲索引')
            if sum(p.stat().st_size for p in files) >= 400_000_000:
                raise ValueError('分段、字幕与索引合计超过 400 MB')
            job.update(state='ready', stage='done')
        except (sp.CalledProcessError, OSError, ValueError) as exc:
            job.update(state='failed', error=str(exc))
        save(job)
        print(time.strftime('%F %T'), LABELS[job['state']], job['error'], file=log, flush=True)


def worker(fd):
    # 启动时若上次队列未正常退出，锁已重新获取，可从正在执行的阶段恢复。
    if not os.path.samestat(os.fstat(fd), (Q / 'worker.lock').stat()):
        raise ValueError('请通过 start 启动队列。')
    fcntl.flock(fd, fcntl.LOCK_EX | fcntl.LOCK_NB)
    while True:
        with lock('edit', True):
            task = next((j for j in records() if j['state'] in ('queued', 'running')), None)
            if not task:
                fcntl.flock(fd, fcntl.LOCK_UN)
                return
        run(task, fd)


def start():
    token = lock('worker')
    if token is None:
        print('后台队列正在运行，无需重复启动。')
        return
    with token, (Q / 'worker.log').open('a') as log:
        fd = token.fileno()
        proc = sp.Popen([sys.executable, str(Path(__file__).resolve()), '_worker', str(fd)],
                        cwd=ROOT, stdin=sp.DEVNULL, stdout=log, stderr=sp.STDOUT,
                        pass_fds=(fd,), start_new_session=True)
        print(f'后台队列已启动，进程 {proc.pid}。用 status 查看进度。')


def retry(ep):
    job = next((j for j in reversed(records()) if j['episode'] == ep and j['state'] == 'failed'), None)
    if not job:
        raise ValueError(f'第 {ep} 讲没有失败任务。中断后直接运行 start 即可续跑。')
    job.update(state='queued', error='')
    save(job)
    print(f"已重新排队 {job['id']}，下次从「{STEPS[job['stage']]}」继续。")


def clock(t):
    m, s = divmod(int(t), 60)
    return f'{m:02d}:{s:02d}'


def status(as_json):
    busy = active()
    jobs = records()
    for j in jobs:
        if not busy and j['state'] == 'running':
            j['state'] = 'interrupted'
        log = folder(j) / 'run.log'
        j.update(output=str(folder(j) / 'ChatGPT'), log=str(log), progress='')
        if j['stage'] in ('render', 'compact') and log.is_file():
            with log.open('rb') as stream:
                stream.seek(max(0, log.stat().st_size - 8192))
                tail = stream.read().decode('utf-8', 'replace')
            if j['stage'] == 'render':
                times = re.findall(r'\s(\d+\.\d+)s\s+\d+\.\d+fps', tail)
                now = min(float(times[-1]), j['duration']) if times else 0
                j['progress'] = f"{clock(now)} / {clock(j['duration'])}（{100*now/j['duration']:.1f}%）"
            else:
                passes = re.findall(r'(?m)^pass ([12])', tail)
                if passes:
                    j['progress'] = '第 ' + passes[-1] + ' 遍'
    if as_json:
        print(json.dumps({'active': busy, 'jobs': jobs}, ensure_ascii=False))
        return
    print('后台队列运行中' if busy else '后台队列未运行')
    for j in jobs:
        print(j['id'], j['title'], LABELS[j['state']], STEPS.get(j['stage'], ''), j['progress'])
        if j['state'] == 'ready':
            print('  输出目录', j['output'])
        else:
            print('  日志', j['log'], j['error'])


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = parser.add_subparsers(dest='action', required=True)
    add = sub.add_parser('add', help='按顺序加入讲次')
    add.add_argument('episodes', nargs='+', choices=TITLE.keys(), type=int)
    add.add_argument('--new', action='store_true', help='保留旧任务，建立独立新版')
    add.add_argument('--mix', type=Path, help='使用指定最终 WAV，不复用历史 AAC，仅限单讲')
    add.add_argument('--captions', type=Path, help='补读后修改的字幕和字头表，配合 --mix 和 --new')
    sub.add_parser('start', help='在后台串行执行，自动恢复中断阶段')
    sub.add_parser('status', help='列出状态和日志').add_argument('--json', action='store_true')
    sub.add_parser('retry', help='将失败的讲次再次入队').add_argument('episode', choices=TITLE.keys(), type=int)
    sub.add_parser('_worker').add_argument('fd', type=int)
    args = parser.parse_args()
    try:
        if args.action == '_worker':
            worker(args.fd)
        elif args.action == 'start':
            with lock('edit', True):
                start()
        elif args.action == 'status':
            with lock('edit', True):
                status(args.json)
        else:
            with lock('edit', True):
                if args.action == 'add':
                    if args.mix is not None and len(args.episodes) != 1:
                        parser.error('--mix 每次只接受一讲')
                    for ep in args.episodes:
                        enqueue(ep, args.mix, args.new, args.captions)
                else:
                    retry(args.episode)
    except (OSError, ValueError) as exc:
        parser.error(str(exc))


if __name__ == '__main__':
    main()
