// Cairo works in premultiplied BGRA on little-endian Linux.
#include <algorithm>
#include <cstdint>
#include <cstring>
#include <cmath>
using B = uint8_t;
extern "C" {
void* rsvg_handle_new_from_data(const B*,size_t,void*);
int rsvg_handle_render_cairo(void*,void*);
void g_object_unref(void*);
void* cairo_image_surface_create_for_data(B*,int,int,int,int);
void* cairo_create(void*);
void cairo_destroy(void*);
void cairo_surface_destroy(void*);
void cairo_translate(void*,double,double);
void cairo_set_source_surface(void*,void*,double,double);
void cairo_paint(void*);
void cairo_paint_with_alpha(void*,double);
int ARGBToI420(const B*,int,B*,int,B*,int,B*,int,int,int);
int composite(B *frame,int w,int h,const B *xml,int n,int sw,int top,
              B *sub,int sx,int sy,int aw,int ah,double alpha,
              B *prev,int mix,int bar) {
  auto surf=cairo_image_surface_create_for_data(frame,0,w,h,w*4);
  auto cr=cairo_create(surf);
  auto doc=rsvg_handle_new_from_data(xml,n,nullptr);
  if(!doc)return 0;
  int dx=(w-sw)/2;
  cairo_translate(cr,dx,top);
  int ok=rsvg_handle_render_cairo(doc,cr);
  g_object_unref(doc);
  if(aw>0){
    auto label=cairo_image_surface_create_for_data(sub,0,aw,ah,4*aw);
    cairo_set_source_surface(cr,label,sx-dx,sy-top);
    cairo_paint_with_alpha(cr,alpha);
    cairo_surface_destroy(label);
  }
  cairo_destroy(cr);
  cairo_surface_destroy(surf);
  if(mix>0)for(int j=0;j<w*h*4;j++)
    frame[j]=(int(frame[j])*(256-mix)+int(prev[j])*mix)>>8;
  auto pixels=(uint32_t*)frame;
  for(int y=h-std::max(2,w/620);y<h;y++)
    for(int x=0;x<bar;x++)pixels[y*w+x]=0xffdcb976;
  return ok;
}
int yuv(const B* src,int w,int h,B* out){
  return ARGBToI420(src,w*4,out,w,out+w*h,w/2,out+w*h*5/4,w/2,w,h);
}
}
