"""按 video/tools/depth.py 的方法补齐本讲使用的景深图，模型不随片提交。"""
from pathlib import Path
import json
import sys
sys.path.insert(0,'.work/v2/libs')
import numpy as np
from PIL import Image, ImageFilter
import onnxruntime as ort

def run():
    opts=ort.SessionOptions()
    opts.intra_op_num_threads=2
    opts.inter_op_num_threads=1
    session=ort.InferenceSession('.work/v2/models/depth.onnx',opts,providers=['CPUExecutionProvider'])
    print([(x.name,x.shape) for x in session.get_inputs()])
    img=Path('../video/web/img')
    out=Path('v2/depth')
    out.mkdir(exist_ok=True)
    inputs=sys.argv[1:] or ['.work/v3/29-scenes.json','.work/v3/28-scenes.json']
    sources={s['bg'] for path in inputs for s in json.load(open(path))}
    for name in sorted(sources):
        fn=out/(name+'.png')
        if fn.exists() or (img/'depth'/fn.name).exists(): continue
        a=Image.open(img/'soft'/(name+'.jpg')).convert('RGB')
        w,h=a.size
        k=770/max(w,h)
        size=(max(14,round(w*k/14)*14),max(14,round(h*k/14)*14))
        x=np.asarray(a.resize(size,Image.Resampling.BICUBIC),np.float32)/255
        x=(x-[.485,.456,.406])/[.229,.224,.225]
        d=session.run(None,{'pixel_values':x.transpose(2,0,1)[None].astype('float32')})[0].squeeze()
        lo,hi=np.percentile(d,[1,99.5])
        z=Image.fromarray((np.clip((d-lo)/(hi-lo),0,1)*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.6))
        k=1024/max(w,h)
        z.resize((round(w*k),round(h*k)),Image.Resampling.BICUBIC).filter(ImageFilter.GaussianBlur(1.2)).save(fn)
        print(fn,flush=True)
if __name__=='__main__':run()
