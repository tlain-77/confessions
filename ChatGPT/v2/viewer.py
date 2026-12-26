"""构建可离线打开的下载页。页面只向当前仓库 GET 片段，校验后在本地重组。"""
from pathlib import Path
import os,sys,subprocess as sp, base64
from urllib.parse import quote
if __package__:
    from .names import TITLE, directory, dist, part
else:
    from names import TITLE, directory, dist, part

os.chdir(Path(__file__).resolve().parents[1])
def cover(ep):
    jpg=sp.check_output(['ffmpeg','-v','error','-ss','4.6','-threads','1','-i',dist(ep),
                         '-frames:v','1','-vf','scale=850:-2:flags=lanczos','-threads','1','-pix_fmt','yuvj420p',
                         '-q:v','3','-c:v','mjpeg','-f','image2pipe','-'])
    return 'data:image/jpeg;base64,'+base64.b64encode(jpg).decode()
TEMPLATE="""<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>忏悔录 · 卷一 | 第 28、29 讲</title>
<style>
*{box-sizing:border-box}
:root{color-scheme:dark;--gold:#e6c18b;--paper:#fbf0df;--faint:#baae9e}
body{margin:0;min-height:100vh;color:var(--paper);font-family:"Noto Sans CJK SC","Microsoft YaHei",sans-serif;background:radial-gradient(ellipse at 50% 0%,#292119 0,transparent 64%),#11100f}
main{width:min(1090px,90%);margin:auto;padding:clamp(32px,6vw,74px) 0}
header{text-align:center}header small{display:flex;align-items:center;justify-content:center;gap:1.4em;letter-spacing:.4em;color:var(--gold)}
header small:before,header small:after{content:'';width:4.5em;height:1px;background:#6f5740}
h1{font:600 clamp(29px,4vw,47px)/1.4 "Noto Serif CJK SC","Songti SC",serif;letter-spacing:.16em;margin:14px 0}
p{font-size:15px;line-height:1.8;color:var(--faint);text-wrap:pretty}
section{display:grid;grid-template-columns:1fr 1fr;gap:clamp(19px,3vw,34px);margin:38px 0 30px}
article{min-width:0;overflow:hidden;border:1px solid #574530;border-radius:8px;background:#1c1916;box-shadow:0 18px 40px #0003}
img{display:block;aspect-ratio:16/9;background:#0d0d0d;width:100%;height:auto}
.body{padding:20px clamp(14px,2vw,28px) 22px}
h2{font:600 clamp(18px,2vw,23px)/1.55 "Noto Serif CJK SC","Songti SC",serif;margin:0 0 12px;text-wrap:balance}
a{color:var(--gold);text-underline-offset:4px;cursor:pointer}
.meta{display:flex;justify-content:space-between;gap:5px;font-size:14px;color:#d8c9b4;margin-bottom:20px}
button,.save{display:block;width:100%;font:inherit;font-size:16px;font-weight:600;line-height:1.6;letter-spacing:.1em;cursor:pointer;border-radius:4px;background:var(--gold);color:#2b1b0f;padding:13px;border:0;text-align:center;text-decoration:none}
button:hover,.save:hover{background:#f5dbae}button:disabled{cursor:wait;opacity:.45}
[hidden]{display:none!important}
progress{appearance:none;width:100%;height:4px;border:0;background:#493c2b;color:var(--gold);margin:4px 0 0;display:block}
progress::-webkit-progress-bar{background:#493c2b}progress::-webkit-progress-value{background:var(--gold)}
.status{font-size:13px;line-height:1.7;color:var(--faint);margin-top:12px;min-height:22px;overflow-wrap:anywhere}
nav{display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:13px;border-top:1px solid #40372b;margin-top:16px;padding-top:16px;color:var(--faint)}
nav a{padding:5px 2px}
footer{text-align:center}footer p{font-size:14px}footer a{font-size:14px}
@media(max-width:790px){section{grid-template-columns:1fr}main{max-width:560px}header small{font-size:12px}}
</style>
</head>
<body>
<main><header><small>卷一　·　逐句精读</small><h1>忏悔录</h1><p>请选择要下载的讲次。整讲 MP4 保留了章节菜单，可按段跳转。</p></header>
<section>__PANELS__</section>
<footer><p>下载时请保持本页打开。浏览器从 GitHub 读取四个片段，在本机校验并还原一个 MP4。<br>如果网络中断或手机内存不足，也可以单独下载各段。</p>
<a href="https://github.com/tlain-77/confessions/tree/__REV__/ChatGPT/v2" rel="noreferrer" target="_blank">讲稿、分段时间与制作记录 ↗</a></footer>
</main>
<script>
__PROGRAM__
</script>
<script>
const items=[...document.querySelectorAll("article")];
for(const panel of items){
  const one=selector=>panel.querySelector(selector);
  const ep=panel.dataset.ep,btn=one("button"),txt=one(".status"),meter=one("progress"),save=one(".save");
  let abort=null,dispose=null;
  async function collect(){
    if(abort){abort.abort();return}
    abort=new AbortController();
    btn.textContent="取消下载";
    items.forEach(p=>{if(p!==panel)p.querySelector("button").disabled=true});
    meter.value=0;meter.hidden=false;
    try{
      txt.textContent="正在读取影片信息…";
      const result=await VideoJoin.load(panel.dataset.base,{signal:abort.signal,onProgress:({phase,index,count,received,total})=>{
        if(total)meter.value=received/total;
        if(phase==="download")txt.textContent="第 "+index+" / "+count+" 段　"+(received/1e6).toFixed(1)+" / "+(total/1e6).toFixed(1)+" MB";
        if(phase==="verify"||phase==="assemble")txt.textContent="正在校验并还原影片…";
      }});
      dispose=VideoJoin.link(result,save);
      btn.hidden=true;save.hidden=false;txt.textContent="影片已校验。如果未自动保存，请点击上方按钮。";
      save.click();
    }catch(err){
      txt.textContent=abort.signal.aborted?"已取消。":"下载未完成，请检查网络或使用下方分段链接。";
      btn.textContent="重新下载第 "+ep+" 讲";
    }finally{
      abort=null;meter.hidden=true;
      items.forEach(p=>p.querySelector("button").disabled=false);
    }
  }
  btn.addEventListener("click",collect);
  window.addEventListener("pagehide",event=>{if(!event.persisted&&dispose)dispose()});
}
</script></body></html>"""
def build(rev):
    rev=quote(rev, safe='/')
    root=f'https://raw.githubusercontent.com/tlain-77/confessions/{rev}/ChatGPT/'
    panels=[]
    for ep,d in [(28,'19:30'),(29,'21:29')]:
        title=TITLE[ep].replace('-', ' · ')
        size=dist(ep).stat().st_size
        base=root+quote(directory(ep).as_posix())+'/'
        srt=base+quote(TITLE[ep]+'.srt')
        links=''.join(f'<a href="{base}{quote(part(ep,n))}" download="{part(ep,n)}">第{c}段</a>' for n,c in enumerate('一二三四',1))
        panels.append(f'''<article data-ep="{ep}" data-base="{base}" aria-label="{title}">
<img alt="{title}" src="{cover(ep)}">
<div class="body"><h2>{title.split(' · ',1)[1]}</h2>
<div class="meta"><span>整讲　{d}　·　1080p</span><a href="{srt}" download="{TITLE[ep]}.srt">中文字幕</a></div>
<button>下载第 {ep} 讲　{size/1e6:.0f} MB</button><a class="save" hidden>保存整讲 MP4</a>
<progress max="1" value="0" hidden></progress>
<div class="status" role="status">{'00:46 开始通读，03:06 开始逐句讲解。' if ep==28 else '00:59 回到卷一，19:07 用三句话收尾。'}</div>
<nav aria-label="第 {ep} 讲分段"><span>分段</span>{links}</nav></div></article>''')
    script=Path('v2/join.js').read_text()
    assert '</script>' not in script
    dest=Path('成片/忏悔录-卷一结尾-整讲下载.html')
    dest.parent.mkdir(exist_ok=True)
    dest.write_text(TEMPLATE.replace('__PROGRAM__',script).replace('__PANELS__',''.join(panels)).replace('__REV__',rev),encoding='utf-8')
if __name__=='__main__':build(sys.argv[1])
