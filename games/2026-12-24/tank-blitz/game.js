'use strict';
const $=id=>document.getElementById(id),canvas=$('field'),g=canvas.getContext('2d');
const models=[
 ['Железный Ходок','Шагает через скалы',320,160,95,.85,'#91a7bc'],
 ['Т-34-85','Быстрая перезарядка',250,185,48,.32,'#92ba67'],
 ['Тигр','Усиленная броня',460,112,110,1.05,'#e1ba7a'],
 ['Рысь','Манёвренный разведчик',190,250,32,.21,'#61cbd7']
];
let W,H,scale,unit=0,mode='menu',p,foes,bullets,bits,kills,wave,goal,rocks,trees,road,camX,camY;
const held=new Set(),size=1900,clamp=(n,a,b)=>Math.max(a,Math.min(n,b));
const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const bearing=(a,b)=>Math.atan2(b.y-a.y,b.x-a.x);
function resize(){
 scale=clamp(Math.min(innerWidth,innerHeight)/550,.52,1.6);
 W=canvas.width=Math.round(innerWidth/scale);H=canvas.height=Math.round(innerHeight/scale)
}
resize();addEventListener('resize',resize);
function circle(x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill()}
function rect(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
function map(){
 road=document.createElement('canvas');road.width=road.height=size;
 const c=road.getContext('2d');c.fillStyle='#618949';c.fillRect(0,0,size,size);
 for(let i=0;i<4500;i++){
  c.fillStyle=i%2?'#38593730':'#a9c45d30';
  c.fillRect(Math.random()*size,Math.random()*size,3+Math.random()*19,4);
 }
 function path(a,b,d,e){
  c.beginPath();c.moveTo(a,b);c.lineTo(d,e);
  c.lineWidth=86;c.strokeStyle='#273431';c.stroke();c.lineWidth=79;c.strokeStyle='#575955';c.stroke();
  c.setLineDash([25,22]);c.strokeStyle='#ddc88c';c.lineWidth=3;c.stroke();c.setLineDash([])
 }
 path(0,1000,size,700);path(630,0,980,size);
 rocks=[];trees=[];
 for(let i=0;i<340;i++){
  const t={x:Math.random()*size,y:Math.random()*size,r:13+Math.random()*18};
  if(Math.abs(t.y+t.x*.158-1000)<75||Math.abs(t.x-t.y*.18-630)<75||distance(t,p)<120)continue;
  if(i<45)rocks.push(t);else trees.push(t)
 }
}
function select(i){
 unit=(i+models.length)%models.length;
 const [name,info,hp,speed,power]=models[unit];
 $('model').textContent=name;$('desc').textContent=info;
 $('spec').textContent='Броня '+hp+'   •   Скорость '+speed+'   •   Урон '+power;
 p={x:950,y:950,a:-.6,hp,cd:0};foes=[];bullets=[];bits=[];kills=wave=0;map();
}
function deploy(){
 wave++;
 for(let i=0;i<8;i++){
  const ang=i*Math.PI/4+wave;
  foes.push({x:clamp(p.x+Math.cos(ang)*480,40,size-40),y:clamp(p.y+Math.sin(ang)*480,40,size-40),a:ang+Math.PI,hp:65+wave*5,cd:1+Math.random()*3})
 }
}
function start(){
 if(mode!=='pause'){select(unit);deploy()}
 mode='play';document.body.classList.add('play');goal=null
}
function menu(next,title){
 mode=next;document.body.classList.remove('play');held.clear();reset();
 $('title').textContent=title;$('start').textContent=next==='pause'?'Продолжить':'В бой';
 $('garage').hidden=next==='menu';$('chooser').hidden=next!=='menu';
 $('summary').textContent=next==='menu'?'5 волн  /  40 противников':kills+' из 40 противников уничтожено'
}
function pause(){if(mode==='play')menu('pause','Пауза')}
function shoot(t,angle,speed){
 bullets.push({x:t.x,y:t.y,vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed,age:0,own:t===p})
}
function burst(t){
 for(let i=0;i<14;i++)bits.push({x:t.x,y:t.y,vx:Math.random()*200-100,vy:Math.random()*200-100,life:.2+Math.random()*.35})
}
function update(dt){
 const m=models[unit],key=(a,b)=>Number(held.has(a)||held.has(b));
 const dx=key('KeyD','ArrowRight')-key('KeyA','ArrowLeft'),dy=key('KeyS','ArrowDown')-key('KeyW','ArrowUp');
 const k=m[3]*dt/Math.max(1,Math.hypot(dx,dy));
 for(let d of ['x','y']){
  const old=p[d];p[d]=clamp(old+(d==='x'?dx:dy)*k,24,size-24);
  if(unit&&rocks.some(r=>distance(p,r)<r.r+17))p[d]=old;
 }
 const near=foes.reduce((a,b)=>distance(a,p)<distance(b,p)?a:b);
 p.a=goal?Math.atan2(goal.y-(p.y-camY),goal.x-(p.x-camX)):bearing(p,near);
 p.cd-=dt;
 if((held.delete('tap')||held.has('Space')||held.has('mouse'))&&p.cd<=0){shoot(p,p.a,640);p.cd=m[5]}
 for(let f of foes){
  const a=f.a=bearing(f,p),d=distance(f,p),v=d>235?65+wave*5:d<120?-40:0;
  f.x+=Math.cos(a)*dt*v;f.y+=Math.sin(a)*dt*v;
  if((f.cd-=dt)<=0&&d<490){shoot(f,a+Math.random()*.24-.12,148+wave*8);f.cd=2.8+Math.random()*2}
 }
 for(const b of bullets){
  b.x+=b.vx*dt;b.y+=b.vy*dt;b.age+=dt;
  const t=b.own?foes.find(f=>f.hp>0&&distance(f,b)<21):distance(p,b)<22?p:null;
  if(t){
   t.hp-=b.own?m[4]:9;b.age=9;burst(b);
   if(t!==p&&t.hp<=0){kills++;if(kills%4===0)p.hp=Math.min(m[2],p.hp+24)}
  }
 }
 bullets=bullets.filter(b=>b.age<4);
 foes=foes.filter(f=>f.hp>0);
 for(let b of bits){b.life-=dt;b.x+=b.vx*dt;b.y+=b.vy*dt}bits=bits.filter(b=>b.life>0);
 $('score').textContent='Волна '+wave+' / 5   •   '+kills+' / 40';
 $('armor').textContent='♥ '+Math.max(0,p.hp)+'   ·   '+(p.cd>0?p.cd.toFixed(1)+' с':'Готово');
 if(p.hp<=0)menu('over','Бой окончен');else if(!foes.length){if(kills===40)menu('over','Победа!');else deploy()}
}
function tank(t,ally){
 const color=ally?models[unit][6]:'#d37457';
 g.save();g.translate(t.x,t.y);g.rotate(t.a);g.scale(ally?1.18:1,ally?1.18:1);
 circle(1,4,21,'#15212ca6');
 for(let s of [-1,1]){
  if(ally&&!unit){
   for(let j of [-1,1]){
    g.save();g.rotate(Math.atan2(s,j));rect(9,-3,25,6,'#162331');rect(11,-2,19,4,color);circle(32,0,5,'#182633');circle(32,0,3,'#ffb84c');g.restore()
   }
  }else{
   rect(-20,s*14-5,40,10,'#1c2928');for(let i=-17;i<20;i+=6)rect(i,s*14-4,2,8,'#465051')
  }
 }
 rect(-17,-12,34,24,'#1c2928');rect(-15,-10,30,20,color);
 rect(0,-4,36,8,'#1a2425');rect(0,-2,34,4,'#adb5a5');rect(31,-3,4,6,'#ffcb48');
 circle(0,0,12,'#233342');circle(0,0,9,color);rect(-4,-5,6,10,'#3b4341');g.restore();
 rect(t.x-18,t.y-34,36,4,'#1b2c26');rect(t.x-18,t.y-34,36*t.hp/(ally?models[unit][2]:65+wave*5),4,ally?'#9dfb9f':'#ff796a')
}
function draw(){
 camX=p.x-W/2;camY=p.y-H/2;
 rect(0,0,W,H,'#354631');g.save();g.translate(-camX,-camY);g.drawImage(road,0,0);
 for(let t of trees){
  circle(t.x+5,t.y+6,t.r,'#203c31a1');circle(t.x,t.y,t.r,'#254e38');circle(t.x-3,t.y-3,t.r*.78,'#38704a');circle(t.x-6,t.y-6,t.r*.48,'#57864c')
 }
 for(let r of rocks){
  circle(r.x+5,r.y+6,r.r,'#27342f');circle(r.x,r.y,r.r,'#79796b');circle(r.x-5,r.y-7,r.r*.7,'#a5a191')
 }
 for(let f of foes)tank(f,false);
 tank(p,true);
 for(let b of bullets){circle(b.x,b.y,8,b.own?'#ffe25366':'#ff493688');circle(b.x,b.y,4,b.own?'#fffcae':'#ff8065')}
 for(let b of bits)circle(b.x,b.y,b.life*17,b.life>.25?'#fff288':'#ec8438');
 if(goal){g.strokeStyle='#a1ff97';g.lineWidth=2;g.beginPath();g.arc(goal.x+camX,goal.y+camY,13,0,7);g.stroke()}
 g.restore();
 const x=W-132,y=90;rect(x,y,116,116,'#142d27b0');for(let f of foes)circle(x+f.x/size*116,y+f.y/size*116,3,'#ff7965');circle(x+p.x/size*116,y+p.y/size*116,5,'#a4ff99')
}
function input(k,down){
 if(!down){held.delete(k);return}
 if(k==='Space'&&mode==='play'&&p.cd<=0)held.add('tap');
 if(mode==='play'){
  if(k==='KeyP'||k==='Escape')pause();else if(k==='KeyR'){mode='menu';start()}else held.add(k)
 }else if(['Enter','Space','KeyP'].includes(k))start();
 else if(mode==='menu'&&['KeyA','ArrowLeft','KeyD','ArrowRight'].includes(k))select(unit+(['KeyA','ArrowLeft'].includes(k)?-1:1))
}
const reset=controls(document.querySelector('.pad'),{stick:{},actions:{Space:'Огонь'}},input);
addEventListener('keydown',e=>{if(!e.repeat)input(e.code,true)});
addEventListener('keyup',e=>input(e.code,false));addEventListener('blur',pause);
function target(e){goal={x:e.clientX*W/innerWidth,y:e.clientY*H/innerHeight}}
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);target(e);held.add('mouse')};
canvas.onpointermove=target;canvas.onlostpointercapture=e=>{held.delete('mouse');if(e.pointerType!=='mouse')goal=null};
$('prev').onclick=()=>select(unit-1);$('next').onclick=()=>select(unit+1);
$('start').onclick=start;$('pause').onclick=pause;$('garage').onclick=()=>{select(unit);menu('menu','Танк Блиц')};
select(0);
let last=performance.now();
function frame(t){if(mode==='play')update(Math.min(.04,(t-last)/1000));last=t;draw();requestAnimationFrame(frame)}
requestAnimationFrame(frame);
