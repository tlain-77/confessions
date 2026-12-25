// 镜头空间从 1920×1080 投射到名画，按 art.js 的三次反向采样计算位移。
// 深浅图在镜头中心取焦平面。连续坐标避免了慢速移动时按整像素跳动。
#include <algorithm>
#include <cmath>
#include <cstdint>
#include <cstddef>
using B=uint8_t;
static inline float at(const float *img, int w, int h, float u,float v){
    float x=std::clamp(u*w-.5f,0.f,w-1.005f),y=std::clamp(v*h-.5f,0.f,h-1.005f);
    int i=int(x),j=int(y); x-=i; y-=j;
    const float* p=img+j*w+i;
    return (p[0]*(1-x)+p[1]*x)*(1-y)+(p[w]*(1-x)+p[w+1]*x)*y;
}
extern "C" {
void* rsvg_handle_new_from_data(const B*,size_t,void*);
int rsvg_handle_render_cairo(void*,void*);
void g_object_unref(void*);
void* cairo_image_surface_create_for_data(B*,int,int,int,int);
void* cairo_create(void*);
void cairo_destroy(void*);
void cairo_surface_destroy(void*);
void cairo_scale(void*,double,double);
void* sws_getContext(int,int,int,int,int,int,int,void*,void*,void*);
int sws_scale(void*,const B*const*,const int*,int,int,B*const*,const int*);
const int* sws_getCoefficients(int);
int sws_setColorspaceDetails(void*,const int*,int,const int*,int,int,int,int);
int av_get_pix_fmt(const char*);
void mesh(float* out,const float* z,int dw,int dh,int w,int h,float cx,float cy,float vx,float vy,float px,float py,float dz){
    const float focus=at(z,dw,dh,cx,cy);
    for(int j=0;j<270;j++)for(int i=0;i<480;i++){
        const float x=cx+((i+.5f)/240-1)*vx,y=cy+((j+.5f)/135-1)*vy;
        float u=x,v=y;
        for(int n=0;n<3;n++){
            float k=at(z,dw,dh,u,v)-focus;
            u=cx+(x-cx-px*k)/(1+dz*k);
            v=cy+(y-cy-py*k)/(1+dz*k);
        }
        // 只插值小幅的视差位移，主推拉按全分辨率求值。
        *out++=(u-x)*w; *out++=(v-y)*h;
    }
}
void coords(float *xy,float x0,float y0,float dx,float dy) {
    for(int j=0;j<1080;j++) {
        float* row=xy+j*3840;
        for(int i=0;i<1920;i++) {
            row[2*i]+=x0+dx*i;row[2*i+1]+=y0+dy*j;
        }
    }
}
// 由动态光、背景画、暗角和原片固定细颗粒组成舞台。暗部留色。
void screen(B *p,const B *gain,const B *light,int count){
    for(int j=0;j<count;j++){
        for(int k=0;k<4;k++)p[4*j+k]=std::min(255,((int(p[4*j+k])*gain[j]+128)>>8)+int(light[4*j+k]));
    }
}
int svg(B *p,int w,int h,const B *xml,int n,double scale){
    auto doc=rsvg_handle_new_from_data(xml,n,nullptr);
    if(!doc)return 0;
    auto surf=cairo_image_surface_create_for_data(p,0,w,h,w*4);
    auto cr=cairo_create(surf);
    cairo_scale(cr,scale,scale);
    int ok=rsvg_handle_render_cairo(doc,cr);
    cairo_destroy(cr);cairo_surface_destroy(surf);g_object_unref(doc);
    return ok;
}
// 预乘 Alpha。对线条施加高斯柔光，再叠回清晰描边，避免在暗底上出现白边。
void actor(B *p,const B *fg,const B *blur,int x,int y,int w,int h){
    for(int j=0;j<h;j++){
        B* dst=p+((y+j)*1920+x)*4;
        const B *s=fg+j*w*4,*b=blur+j*w*4;
        for(int i=0;i<w;i++){
            if(s[i*4+3]==0&&b[i*4+3]==0)continue;
            int a=255-s[i*4+3];
            for(int k=0;k<3;k++) {
                int l=i*4+k;
                int glow=std::max(0,int(b[l])*143-int(b[i*4+3])*21);
                int rgb=int(dst[l])+((glow*(255-int(dst[l]))+32768)>>16);
                dst[l]=std::min(255,int(s[l])+((rgb*a+128)>>8));
            }
        }
    }
}
void over(B *p,const B *s,int x,int y,int w,int h,int a){
    for(int j=0;j<h;j++){
        B *d=p+((y+j)*1920+x)*4;
        for(int i=0;i<w*4;i+=4){
            if(s[i+3]==0)continue;
            const int bg=256-((s[i+3]*a+128)>>8);
            for(int k=0;k<3;k++)d[i+k]=std::min(255,(d[i+k]*bg+s[i+k]*a+128)>>8);
        }
        s+=w*4;
    }
}
int yuv(const B* rgb,B* dst) {
    static void *s=nullptr;
    if(!s){
        s=sws_getContext(1920,1080,av_get_pix_fmt("bgra"),1920,1080,av_get_pix_fmt("yuv420p"),2|0x40000|0x2000,nullptr,nullptr,nullptr);
        if(!s)return -1;
        auto c=sws_getCoefficients(1);
        if(sws_setColorspaceDetails(s,c,1,c,0,0,1<<16,1<<16)<0)return -1;
    }
    const B* src[]={rgb,nullptr,nullptr,nullptr};
    B *out[]={dst,dst+2073600,dst+2592000,nullptr};
    int pitch[]={7680,0,0,0},stride[]={1920,960,960,0};
    return sws_scale(s,src,pitch,0,1080,out,stride);
}
}
