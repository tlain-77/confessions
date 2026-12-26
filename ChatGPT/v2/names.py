"""两讲的正式文件名。所有路径以 ChatGPT 目录为基准。"""
from pathlib import Path

TITLE = {
    28: '第二十八讲-我的存在就是你所赐与的',
    29: '第二十九讲-卷一总结-你造我们是为了你',
}


def directory(ep):
    return Path('成片') / TITLE[ep]


def part(ep, i):
    if i not in range(1, 5):
        raise ValueError('分段编号应为 1 到 4')
    return f'{TITLE[ep]}-第{i}段.mp4'


def dist(ep):
    return Path('master') / (TITLE[ep] + '（发布版）.mp4')


def master(ep):
    return Path('master') / (TITLE[ep] + '（高清版）.mp4')
