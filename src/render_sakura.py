#!/usr/bin/env python3
"""Render a glowing procedural sakura bouquet GIF using Pillow only."""
from __future__ import annotations
import argparse
import math
import random
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter

def petal_points(cx, cy, rx, ry, angle, steps=24):
    points=[]
    ca,sa=math.cos(angle),math.sin(angle)
    for i in range(steps):
        t=2*math.pi*i/steps
        x,y=rx*math.cos(t),ry*math.sin(t)*(0.72+0.28*math.cos(t))
        points.append((cx+x*ca-y*sa,cy+x*sa+y*ca))
    return points

def draw_blossom(base,x,y,radius,phase,scale=1.0):
    glow=Image.new("RGBA",base.size,(0,0,0,0))
    gd=ImageDraw.Draw(glow,"RGBA")
    for i in range(5):
        a=2*math.pi*i/5+phase
        px,py=x+math.cos(a)*radius*.37,y+math.sin(a)*radius*.37
        poly=petal_points(px,py,radius*.43,radius*.27,a)
        gd.polygon(poly,fill=(255,105,174,75),outline=(255,205,233,210))
    base.alpha_composite(glow.filter(ImageFilter.GaussianBlur(max(2,int(radius*.2)))))
    d=ImageDraw.Draw(base,"RGBA")
    for i in range(5):
        a=2*math.pi*i/5+phase
        px,py=x+math.cos(a)*radius*.37,y+math.sin(a)*radius*.37
        poly=petal_points(px,py,radius*.43,radius*.27,a)
        d.polygon(poly,fill=(248,104,174,88),outline=(255,221,240,235))
    d.ellipse((x-radius*.13,y-radius*.13,x+radius*.13,y+radius*.13),
              fill=(255,222,169,235),outline=(255,250,237,220))

def make_frame(width,height,frame,frames,seed=8):
    t=frame/frames*math.tau
    random.seed(seed)
    bg=Image.new("RGBA",(width,height),(5,6,15,255))
    haze=Image.new("RGBA",(width,height),(0,0,0,0))
    ImageDraw.Draw(haze,"RGBA").ellipse((width*.02,height*.04,width*.72,height*.62),fill=(100,30,76,48))
    bg.alpha_composite(haze.filter(ImageFilter.GaussianBlur(max(8,int(width*.14)))))
    d=ImageDraw.Draw(bg,"RGBA")
    for i in range(105):
        x,y=(i*97.13)%width,(i*53.71)%height
        twinkle=.45+.55*(.5+.5*math.sin(t*2+i))
        r=max(1,.7+(i%3)*.45)
        d.ellipse((x-r,y-r,x+r,y+r),fill=(220,210,239,int(70+130*twinkle)))
    mx,my,mr=width*.25,height*.19,width*.105
    mg=Image.new("RGBA",bg.size,(0,0,0,0))
    ImageDraw.Draw(mg,"RGBA").ellipse((mx-mr*1.5,my-mr*1.5,mx+mr*1.5,my+mr*1.5),fill=(255,194,221,75))
    bg.alpha_composite(mg.filter(ImageFilter.GaussianBlur(max(5,int(width*.055)))))
    d=ImageDraw.Draw(bg,"RGBA")
    d.ellipse((mx-mr,my-mr,mx+mr,my+mr),fill=(229,211,211,235),outline=(255,236,241,200),width=2)
    for ox,oy,ratio in [(-.28,-.2,.18),(.22,-.08,.12),(-.05,.28,.16),(.34,.3,.08)]:
        x,y,r=mx+ox*mr,my+oy*mr,ratio*mr
        d.ellipse((x-r,y-r,x+r,y+r),fill=(145,128,143,38))
    kx,ky=width*.57,height*.79
    for i in range(19):
        ex,ey=width*(.25+i*.027),height*(.31+.07*math.sin(i*1.4))
        sway=math.sin(t+i*.65)*width*.008
        d.line([(kx,ky),(kx+sway,height*.62),(ex+sway,ey)],fill=(198,151,187,95),width=1)
    scale=width/540
    for row in range(6):
        for col in range(7):
            nx,ny=(col-3)/3,(row-2.5)/2.5
            if nx*nx+ny*ny*1.08<1.05:
                x=width*.55+nx*width*.235+math.sin(t+row+col)*width*.004
                y=height*.43+ny*height*.145+math.cos(t*.7+col)*height*.003
                draw_blossom(bg,x,y,(13+(row+col)%4)*scale,row*.3+col*.8+t*.05,scale)
    d=ImageDraw.Draw(bg,"RGBA")
    for i in range(13):
        ex,ey=width*(.31+i*.04),height*(.36+.035*math.sin(i*1.7))
        d.line([(kx,ky),(ex,ey)],fill=(255,190,222,65),width=1)
    d.line([(kx,ky),(kx-width*.12,height*.75),(kx-width*.15,height*.72),(kx-width*.13,height*.69),(kx-width*.08,height*.71),(kx,ky)],fill=(255,107,171,220),width=max(2,int(4*scale)),joint="curve")
    d.line([(kx,ky),(kx+width*.11,height*.75),(kx+width*.15,height*.72),(kx+width*.13,height*.69),(kx+width*.08,height*.71),(kx,ky)],fill=(255,107,171,220),width=max(2,int(4*scale)),joint="curve")
    d.rounded_rectangle((kx-width*.027,ky-height*.014,kx+width*.027,ky+height*.014),radius=max(2,int(5*scale)),fill=(255,145,194,235),outline=(255,225,239,240),width=1)
    for i in range(22):
        phase=(i/22+frame/frames*.32)%1
        x=(i*83+frame*1.3*(1+i%3))%width+math.sin(t*1.3+i)*width*.025
        y=phase*height*1.15-height*.08+math.cos(t+i)*height*.012
        d.polygon(petal_points(x,y,4*scale,2.3*scale,t+i),fill=(255,163,204,170),outline=(255,230,242,170))
    return bg.convert("P",palette=Image.Palette.ADAPTIVE,colors=192)

def render(output:Path,width=540,height=900,frames=36,duration=65):
    if width<160 or height<160 or frames<2:
        raise ValueError("Width/height must be at least 160 and frames at least 2.")
    output.parent.mkdir(parents=True,exist_ok=True)
    images=[make_frame(width,height,i,frames) for i in range(frames)]
    images[0].save(output,save_all=True,append_images=images[1:],duration=duration,loop=0,optimize=True,disposal=2)
    print(f"Saved {output} ({output.stat().st_size/1024:.1f} KB)")

def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("--width",type=int,default=540)
    p.add_argument("--height",type=int,default=900)
    p.add_argument("--frames",type=int,default=36)
    p.add_argument("--duration",type=int,default=65)
    p.add_argument("--output",type=Path,default=Path("assets/sakura-bouquet.gif"))
    a=p.parse_args()
    render(a.output,a.width,a.height,a.frames,a.duration)

if __name__=="__main__":
    main()
