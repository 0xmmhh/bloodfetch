#include <cstdio>
#include <cmath>
#include <algorithm>
#include <cstdlib>
constexpr int W=360,H=204;
float a[256][256];
inline float mix(float a,float b,float t){return a+(b-a)*t*t*(3-2*t);}
inline float n(float x,float y){
 int i=floorf(x),j=floorf(y); x-=i;y-=j;
 auto b=a[i&255],c=a[(i+1)&255];
 return mix(mix(b[j&255],c[j&255],x),mix(b[(j+1)&255],c[(j+1)&255],x),y);
}
float f(float x,float y,int k=5){
 float t=0,m=.56;
 for(int i=0;i<k;i++){t+=m*n(x,y);float u=1.65*x+1.23*y;y=1.65*y-1.23*x;x=u;m*=.51;}
 return t;
}
int main(){
 for(auto&r:a)for(float&v:r)v=rand()*2.f/RAND_MAX-1;
 unsigned char buf[H][W];
 for(int frame=0;frame<600;frame++){
 float t=frame*.003;
 for(int j=0;j<H;j++)for(int i=0;i<W;i++){
 float x=(i-180.f)/86,y=(j-102.f)/86,u=x*1.7+t*.2,v=y*1.6+t;
 float q=f(u,v,4),p=f(u+4,v-8,4);
 float d=f(u+1.8*q+t,v+1.3*p,5);
 float l=f(u+d+.5*p,v+2*q+.33*t,6);
 float glow=expf(-.82f*x*x-1.42f*y*y);
 buf[j][i]=std::clamp(int(275*glow*powf(std::max(.03f,.46f+l+.19f*d),2.15f)),0,255);
 }
 fwrite(buf,1,sizeof buf,stdout);
 }
}
