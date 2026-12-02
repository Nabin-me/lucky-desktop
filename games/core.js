'use strict';
window.Disc={games:[],register(meta,build){this.games.push({meta,build})}};
const G=window.Disc, W=640, H=360, PI=Math.PI;
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)), mix=(a,b,t)=>a+(b-a)*t, mod=(a,b)=>((a%b)+b)%b;
function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function poly(c,pts,fill,stroke,w=1){c.beginPath();for(let i=0;i<pts.length;i+=2)i?c.lineTo(pts[i],pts[i+1]):c.moveTo(pts[i],pts[i+1]);c.closePath();if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke()}}
function line(c,pts,color,w=1){c.beginPath();for(let i=0;i<pts.length;i+=2)i?c.lineTo(pts[i],pts[i+1]):c.moveTo(pts[i],pts[i+1]);c.strokeStyle=color;c.lineWidth=w;c.stroke()}
function circle(c,x,y,r,color,stroke,w=1){c.beginPath();c.arc(x,y,Math.max(.1,r),0,PI*2);if(color){c.fillStyle=color;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke()}}
function rect(c,x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
function txt(c,s,x,y,color='#fff',size=13,align='left',font='Verdana'){c.fillStyle=color;c.font='bold '+size+'px '+font;c.textAlign=align;c.textBaseline='middle';c.fillText(String(s),x,y)}
function grad(c,x,y,x1,y1,colors){let g=c.createLinearGradient(x,y,x1,y1);colors.forEach((k,i)=>g.addColorStop(i/(colors.length-1),k));return g}
function sky(c,a,b){rect(c,0,0,W,H,grad(c,0,0,0,H,[a,b]))}
function chip(c,label,x=12,y=12){c.font='bold 11px Tahoma, sans-serif';const width=c.measureText(label).width+16;rect(c,x,y,width,22,'#0a1727bc');rect(c,x,y,3,22,'#ffb94e');txt(c,label,x+8,y+11,'#fff',11,'left','Tahoma')}
function particles(){let ps=[];return{birth(x,y,n,col,power=60){for(let k=0;k<n;k++){let a=Math.random()*PI*2,m=power*(.35+Math.random()*.8);ps.push({x,y,vx:Math.cos(a)*m,vy:Math.sin(a)*m-8,life:.2+Math.random()*.36,col,r:1+Math.random()*3})}if(ps.length>190)ps.splice(0,ps.length-190)},step(d){for(let i=ps.length-1;i>=0;i--){let p=ps[i];p.x+=p.vx*d;p.y+=p.vy*d;p.vy+=42*d;p.life-=d;if(p.life<=0)ps.splice(i,1)}},draw(c){for(const p of ps){c.globalAlpha=Math.min(1,p.life*5);rect(c,p.x,p.y,p.r,p.r,p.col)}c.globalAlpha=1}}}
function pines(c,sx,base,col,scale=1){for(let i=0;i<20;i++){let x=i*52-mod(sx,52)-35,h=(20+16*(.5+Math.sin(i*1.4+Math.floor(sx/52)*1.4)*.5))*scale;poly(c,[x-h*.44,base,x,base-h,x+h*.44,base],col)}}
function key(name,code,sub){return{name,code,sub}}
