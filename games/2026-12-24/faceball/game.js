'use strict';
const $=id=>document.getElementById(id),canvas=$('field'),g=canvas.getContext('2d');
const keys=new Set(),clamp=(n,a,b)=>Math.max(a,Math.min(n,b));
let w,h,x,y,vx,vy,r,px,py,pr,score,hp,record=0,mode='menu',last=0,trail=[],flash=0;
try{record=+localStorage.getItem('lahta.faceball')||0}catch{}
$('record').textContent='Личный рекорд  •  '+record;
function serve(){x=w*.5;y=h*.23;vx=w*.14*(Math.random()<.5?1:-1);vy=0;trail=[]}
function resize(){
 const d=Math.min(2,devicePixelRatio);w=innerWidth;h=innerHeight;canvas.width=w*d;canvas.height=h*d;g.scale(d,d);
 r=clamp(Math.min(w,h)*.049,14,32);pr=r*2.15;px=w/2;py=h*.8;serve()
}
resize();addEventListener('resize',resize);
function hud(){$('score').textContent='Счёт '+score;$('hp').textContent='♥'.repeat(hp)+'♡'.repeat(3-hp)}
function start(){
 if(mode!=='pause'){resize();hp=3;score=0;hud()}
 mode='play';$('menu').hidden=true
}
function menu(next){
 if(mode!=='play')return;
 mode=next;keys.clear();$('menu').hidden=false;
 $('title').textContent=next==='pause'?'Пауза':score+' очк'+(score%10===1&&score%100!==11?'о':score%10>=2&&score%10<=4&&!(score%100>=12&&score%100<=14)?'а':'ов');
 $('start').textContent=next==='pause'?'Продолжить':'Ещё раз';
 $('record').textContent='Личный рекорд  •  '+record
}
$('start').onclick=start;$('pause').onclick=()=>menu('pause');
addEventListener('blur',()=>menu('pause'));
addEventListener('keydown',e=>{
 if(e.repeat)return;
 if(e.code==='Escape'||e.code==='KeyP'){if(mode==='pause')start();else menu('pause')}
 else if(e.code==='KeyR'){mode='menu';start()}
 else if(['Space','Enter'].includes(e.code)&&mode!=='play'){e.preventDefault();start()}
 else keys.add(e.code)
});
addEventListener('keyup',e=>keys.delete(e.code));
canvas.onpointerdown=canvas.onpointermove=e=>{if(mode==='play'){px=e.clientX;py=e.clientY-(e.pointerType==='mouse'?0:pr*.7)}};
function update(dt){
 px=clamp(px+(keys.has('ArrowRight')-keys.has('ArrowLeft'))*dt*w*.9,pr*.5,w-pr*.5);
 py=clamp(py+(keys.has('ArrowDown')-keys.has('ArrowUp'))*dt*h*.8,h*.43,h-pr*.65);
 const gravity=h*(1.26+Math.min(score*.055,1));
 x+=vx*dt;y+=vy*dt;vy+=gravity*dt;flash=Math.max(0,flash-dt);
 if(x<r||x>w-r){vx=-vx;x=clamp(x,r,w-r)}
 if(y<r+52){vy=Math.abs(vy);y=r+52}
 if(vy>0&&y<=py+r*.25&&Math.hypot((px-x)*.87,py-y)<pr+r){
  score++;hud();flash=.24;
  if(score>record){record=score;try{localStorage.setItem('lahta.faceball',record)}catch{}}
  vy=-Math.sqrt(2*gravity*Math.max(.2*h,y-.13*h));vx=clamp((x-px)*5+vx*.5+(Math.random()-.5)*140,-w*.68,w*.68)
 }else if(y>h+r){hp--;hud();if(hp===0)menu('over');else serve()}
 trail.push([x,y]);if(trail.length>16)trail.shift()
}
function circle(x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill()}
function draw(t){
 const bg=g.createLinearGradient(0,0,w,h);bg.addColorStop(0,'#26215b');bg.addColorStop(1,'#0b5362');g.fillStyle=bg;g.fillRect(0,0,w,h);
 for(let i=0;i<80;i++)circle((i*213.1)%w,(i*95+t*.012)%h,1+i%3,'#96fcff38');
 g.strokeStyle='#adebff27';g.lineWidth=3;g.beginPath();g.arc(w*.5,h*.84,h*.41,0,Math.PI*2);g.stroke();
 g.beginPath();g.moveTo(0,h*.64);g.lineTo(w,h*.64);g.stroke();
 trail.forEach(([a,b],i)=>circle(a,b,r*i/17,'#fc9e6544'));
 circle(x,y+3,r+2,'#ac3b66');circle(x,y,r,'#ff8368');circle(x-r*.2,y-r*.2,r*.69,'#ffb861');
 for(let s of [-1,1])circle(x+s*r*.32,y-r*.04,r*.105,'#352749');
 g.strokeStyle='#352749';g.beginPath();g.arc(x,y+r*.1,r*.28,0,Math.PI);g.stroke();
 circle(px,py,pr+6+flash*60,'#84ffe248');circle(px,py,pr,flash?'#fff':'#86f9ce');
 g.save();g.translate(px,py);g.scale(pr/50,pr/50);g.fillStyle='#135169';
 for(let i=0;i<4;i++){g.beginPath();g.roundRect(i*11-21,-28+Math.abs(i-1)*4,9,38,5);g.fill()}
 circle(0,7,21,'#135169');g.rotate(-.8);g.fillRect(-21,-22,12,30);g.restore()
}
function frame(t){if(mode==='play')update(Math.min(.035,(t-last)/1000));last=t;draw(t);requestAnimationFrame(frame)}
requestAnimationFrame(frame);
