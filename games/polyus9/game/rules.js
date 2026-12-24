/* Полюс-9. Одна и та же симуляция работает в браузере и на сервере. */
(function(root){
'use strict';
const X=12,Z=8,W=25,H=17,DT=1/60,R=.32,BASE=10,STATION=6;
const names=['Иней','Искра','Норд','Пульс','Скат','Вега','Вьюга','Комета'];
const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z),side=t=>t?1:-1;
const clamp=(x,a,b)=>Math.max(a,Math.min(x,b));
const sizes=[[25,17],[33,21],[41,25],[81,51]];
function dims(g){let H=g.length,W=g[0].length,X=(W-1)/2,Z=(H-1)/2;return {W,H,X,Z,BASE:X-2,STATION:Z-2}}
function fixed(x,z,d={X:12,Z:8,STATION:6}){
 const {STATION}=d;
 return Math.abs(x)<=1&&(Math.abs(z)<=1||Math.abs(Math.abs(z)-STATION)<=1)
  ||Math.abs(x)>=d.X-3&&Math.abs(z)<=3;
}
function preset(n){
 const [W,H]=sizes[n],X=(W-1)/2,Z=(H-1)/2,D={X,Z,STATION:Z-2};
 const grid=Array.from({length:H},()=>Array(W).fill('.'));
 for(let z=-Z;z<=Z;z++)for(let x=-X;x<=X;x++){
  if(fixed(x,z,D))continue;
  const a=Math.abs(x),b=Math.abs(z);
  let k='.';
  if(n===3){
   // Меридиан. Два пути к станциям и длинные коридоры от баз к центру.
   if(a===5&&b>=3&&b<=7||b===7&&a>=5&&a<=9||
      b===4&&a>=13&&a<=18||a===18&&b>=4&&b<=7||
      a===13&&b>=11&&b<=16||b===16&&a>=9&&a<=13||
      a===5&&b>=17&&b<=20||b===20&&a>=5&&a<=8||
      a===24&&b>=7&&b<=12||b===12&&a>=24&&a<=29||
      b===18&&a>=19&&a<=24||a===24&&b>=18&&b<=21||
      a===32&&b>=4&&b<=8||b===8&&a>=32&&a<=35||
      a===34&&b>=16&&b<=20||b===20&&a>=30&&a<=34)k='#';
   if(a===9&&b<=1||a===29&&b<=1||a===18&&b>=12&&b<=14||
      b===12&&a<=2||b===22&&a>=14&&a<=16||a===28&&b>=14&&b<=16)k='=';
   if(a===21&&b<=1||a===5&&b>=12&&b<=14||a===34&&b>=12&&b<=13||
      b===8&&a>=13&&a<=15||b===20&&a>=20&&a<=21)k='I';
   if(a>=9&&a<=13&&b>=8&&b<=9||a>=26&&a<=30&&b>=4&&b<=6||
      b===15&&a>=19&&a<=23||b>=22&&b<=24&&a>=32&&a<=37||
      b>=16&&b<=18&&a<=1)k='~';
   if(a===11&&b===10||a===30&&b===14||a===24&&b===5||a===3&&b===17)k='!';
   if((a===33||a===25||a===15||a===5)&&b===1||
      a===1&&(b===5||b===15||b===20)||a===b+1&&(b===8||b===14)||
      b===10&&(a===18||a===32)||b===22&&a===10||b===21&&a===26)k='>';
   if(a===11&&b===0||a===31&&b===0||a===0&&b===10||a===18&&b===16||a===27&&b===10)k='^';
   if(a===36&&b===0)k='R';
   if(a===27&&b===2||a===8&&b===14)k='F';
   if(a===12&&b===2||a===30&&b===18)k='K';
   if(a===37&&b===7||a===10&&b===19)k='H';
   if(a===21&&b===22)k='S';
   if(a===35&&b===4||a===3&&b===9)k='T';
   if(a===16&&b===8)k='X';
   if(a===38&&b===18)k='?';
   if(a===36&&z===-11||a===4&&z===22)k=x<0?'O':'U';
   grid[z+Z][x+X]=k;continue
  }
  if(n===0){
   if((a===4&&b>=2&&b<=4)||(a===5&&b===4)||(a===8&&b>=5&&b<=6)||(a===9&&b===5))k='#';
   if((a===7&&b<=1)||(a<=1&&b===3)||(a===3&&b===6))k='=';
   if((a===5&&!b)||(a===7&&b===4))k='>';
   if((a===2||a===3)&&b===1||a>9&&b>=5)k='~';
  }else if(n===1){
   if(a===3&&b<=2||a>=6&&a<=8&&b===3||a===6&&b===4||a===2&&b===6)k='#';
   if(a===6&&b===0||a===0&&b===4||a===9&&b===6)k='=';
   if(a===4&&b===5||a===7&&b===1)k='>';
   if(a===4&&b===3||a===1&&b===2)k='!';
   if(a>=5&&a<=7&&b===6)k='~';
  }else{
   if(a===7&&b>1&&b<6||b===5&&a>=5&&a<=6||a===2&&b===3)k='#';
   if(a===4&&b<=1||a===10&&b===5||a===0&&b===4)k='=';
   if(b===0&&a===2||b===5&&a===9)k='>';
   if(a===4&&b===4||a===7&&b===1)k='!';
   if(a>2&&a<6&&b===2||b===7&&a<7)k='~';
  }
  if(n>0){
   if(a===X-4&&b===2||b===Z-3&&a>7&&a<X-3)k='#';
   if(a===10&&b===4||a===12&&b===6)k='I';
   if(a===X-5&&b===0)k='>';
   if(a===X-2&&b===Z-3)k='H';
   if(a===8&&b===Z-2)k='?';
  }
  if(n===2){
   if(a===13&&b>=1&&b<=5)k='=';
   if(a===15&&b===6)k='!';
   if(a===11&&b===1)k='T';
   if(a===14&&b===4)k='K';
   if(a===16&&b===8)k='S'
  }
  if(a===6&&z===-2)k='F';
  if(a===6&&z===2)k='K';
  if(a===X-4&&b===0)k='R';
  if(a===4&&b===0&&n!==2)k='I';
  if(a===2&&b===4)k='X';
  if(a===3&&z===-5)k='H';
  if(a===3&&z===5)k='S';
  if(a===1&&b===2&&n!==1)k='^';
  if(a===X-2&&b===4)k='T';
  if(a===X-2&&b===Z-1)k=(x*z>0?'O':'U');
  if(a===5&&b===Z-1)k='?';
  grid[z+Z][x+X]=k;
 }
 return grid.map(row=>row.join(''));
}
const cell=(g,x,z)=>g[Math.round(z)+(g.length-1)/2]?.[Math.round(x)+(g[0].length-1)/2]||'#';
const steps=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
function valid(g){
 if(!Array.isArray(g)||!sizes.some(([w,h])=>g.length===h&&g[0]?.length===w))return 'Поддерживаются 25 × 17, 33 × 21, 41 × 25 и 81 × 51';
 const d=dims(g),{W,H,X,Z}=d,idx=(x,z)=>(z+Z)*W+x+X;
 if(g.some(r=>typeof r!=='string'||r.length!==W||!/^[.#=>~!IFRKHTSX?OU^]+$/.test(r)))return 'Неверный формат арены';
 const str=g.join('');
 for(const k of ['O','U'])if(![0,2].includes(str.split(k).length-1))return 'Поставь оба портала '+(k==='O'?'№1':'№2')+' или сотри лишние';
 if((str.match(/[FRKHTSX?]/g)||[]).length>48)return 'Лимит предметов — 48';
 if((str.match(/I/g)||[]).length>64)return 'Лимит ледяных блоков — 64';
 let count=0;
 for(let z=-Z;z<=Z;z++)for(let x=-X;x<=X;x++){
  const c=cell(g,x,z);
  if(fixed(x,z,d)&&c!=='.')return 'Освободите базы, станции и центр';
  if(!'#=I'.includes(c))count++;
 }
 const q=[[0,0]],seen=new Set([idx(0,0)]);
 for(const [x,z] of q)for(let i=0;i<4;i++){
  const a=x+steps[i][0],b=z+steps[i][1],c=cell(g,a,b),id=idx(a,b);
  if('#=I'.includes(c)||seen.has(id))continue;
  q.push([a,b]);seen.add(id);
 }
 if(count!==q.length)return 'Есть закрытый участок. Оставьте проход вокруг стен и барьеров.';
 if(count<W*H*.5)return 'Слишком тесно. Уберите часть стен.';
 if(g.join('').split('!').length>31)return 'На карте может быть до 30 импульсных плит.';
 return '';
}

// Типы модулей, количество применений и интервалы заданы в единицах игры.
const loot={
 N:['Снежок','#d0f7ff','❄',0,.52], F:['Метель','#ff67df','Ⅲ',9,.61],
 R:['Рикошет','#ffb438','↝',8,.65], K:['Иней','#66f7ff','❄',10,.48],
 H:['Ремонт','#5dff9f','+',0], S:['Купол','#ad93ff','⬡',0],
 T:['Турбо','#ceff49','»',0], X:['Опыт','#ffe647','★',0], '?':['Сюрприз','#fc88ff','?',0]
};
const levels=[0,24,74,150,260],mods=['Привод','Заряд','Броня'];
// Для ботов скорость и интервал выстрелов заданы множителями, восстановление рывка — в секундах.
const botTuning={speed:.76,fireDelay:2.1,dashCooldown:2.8};
function equip(g){
 const items=[],gates=[],bricks=[],port={},d=dims(g);
 g.forEach((line,j)=>[...line].forEach((v,i)=>{
  let x=i-d.X,z=j-d.Z;
  if(loot[v])items.push({x,z,k:v,wait:0});
  if(v==='I')bricks.push({x,z,hp:3});
  if(v==='O'||v==='U'){port[v]??=[];port[v].push({x,z})}
 }));
 for(const [k,[a,b]] of Object.entries(port))if(a&&b)gates.push({...a,to:b,k},{...b,to:a,k});
 return {items,gates,bricks,d,walk:g.slice(),shots:[],serial:0}
}
function award(s,p,n){
 if(p.level===levels.length)return;
 p.xp=Math.min(levels.at(-1),p.xp+n);
 while(p.xp>=levels[p.level]){
  p.level++;p.points++;event(s,'level',p.x,p.z,p.id,p.level);
 }
}
function improve(s,p,j){
 if(p.points<=0||j<0||j>2||p.mods[j]>=2)return;
 p.mods[j]++;p.points--;
 if(j===2){p.maxHP++;p.hp=Math.min(p.maxHP,p.hp+1)}
 event(s,'mod',p.x,p.z,p.id,j);
}
function visit(s,p){
 if(p.y>.52||p.stun)return;
 if(!p.warp)for(const e of s.gates)if(dist(p,e)<.53){
   p.x=e.to.x;p.z=e.to.z;p.warp=1.6;p.safe=Math.max(p.safe,.35);event(s,'gate',p.x,p.z,p.id);break
 }
 for(const v of s.items){
  if(v.wait||dist(v,p)>.72||v.k==='H'&&p.hp===p.maxHP||v.k==='X'&&p.level===levels.length)continue;
  const k=v.k==='?'?'FRKSTX'[(s.serial+s.tick+p.id)%6]:v.k;
  if(k==='H')p.hp=Math.min(p.maxHP,p.hp+3);
  if(k==='S'){p.shield=3;p.shieldCD=0;p.dash=0}
  if(k==='T')p.boost=5;
  if(loot[k][3]){p.gear=k;p.ammo=loot[k][3];p.fire=0}
  v.wait=k==='X'?15:11;p.bonuses++;award(s,p,k==='X'?18:3);event(s,'loot',v.x,v.z,p.id,k);break
 }
}
function autoAim(s,p){
 let best=99,found;
 for(const v of s.pl)if(v.team!==p.team&&!v.out&&!v.spawn){
  const d=dist(v,p),rating=d-(s.core.owner===v.id?2:0);
  if(d<9.5&&rating<best&&lane(s.walk,p,v)){best=rating;found=v}
 }
 return found
}
function cast(s,p,ax,az){
 if(p.out||p.stun||p.fire>0||p.dash)return;
 const k=p.gear,w=loot[k];
 if(!Number.isFinite(ax)||!Number.isFinite(az)||Math.hypot(ax,az)<.01){
  const a=autoAim(s,p);
  if(a){ax=a.x-p.x;az=a.z-p.z}
  else {if(p.bot)return;ax=p.fx;az=p.fz}
 }
 const angle=Math.atan2(az,ax);
 for(const offset of k==='F'?[-.245,0,.245]:[0]){
  const dir=angle+offset,rate=k==='K'?12:13.6;
  s.shots.push({n:++s.serial,k,i:p.id,x:p.x,z:p.z,y:.61+p.y,vx:Math.cos(dir)*rate,vz:Math.sin(dir)*rate,life:k==='R'?1.42:.87,reb:k==='R'?2:0});
 }
 p.fire=w[4]*(1-.13*p.mods[1])*(p.bot?botTuning.fireDelay:1);
 p.aim=Math.atan2(ax,az);p.anim=.24;p.spawn=0;
 if(p.ammo>0&&!--p.ammo)p.gear='N';
 event(s,'cast',p.x,p.z,p.id,k)
}
function lose(s,p,q){
 if(s.core.owner!==p.id)return;
 Object.assign(s.core,{owner:-1,x:p.x,z:p.z,lock:.15,loose:8});q.steals++;award(s,q,8);event(s,'drop',p.x,p.z,q.id,p.id)
}
function advance(s){
 for(let j=s.shots.length-1;j>=0;j--){
  const b=s.shots[j],p=s.pl[b.i];
  if((b.life-=DT)<=0){s.shots.splice(j,1);continue}
  const wall=(x,z)=>{let k=cell(s.walk,x,z);return k==='#'||k==='I'};
  let x=b.x+b.vx*DT,z=b.z+b.vz*DT;b.y=Math.max(.61,b.y-DT*3);
  if(wall(x,z)){
   const tile=cell(s.walk,x,z);
   if(tile==='I'){
    let u=Math.round(x),v=Math.round(z),block=s.bricks.find(a=>a.x===u&&a.z===v);
    block.hp--;
    if(!block.hp){
     const t=v+s.d.Z,i=u+s.d.X;
     s.walk[t]=s.walk[t].slice(0,i)+'.'+s.walk[t].slice(i+1);event(s,'crack',u,v,p.id);award(s,p,4);
    }
   }else if(b.reb>0){
    b.reb--;
    if(wall(x,b.z))b.vx=-b.vx;else b.vz=-b.vz;
    event(s,'bounce',b.x,b.z,p.id);continue
   }
   s.shots.splice(j,1);continue
  }
  b.x=x;b.z=z;
  for(const a of s.pl)if(!a.out&&a.team!==p.team&&Math.abs(a.y+.62-b.y)<.69&&dist(a,b)<.55){
   s.shots.splice(j,1);
   if(a.shield||a.spawn){event(s,'guard',x,z,a.id);break}
   if(a.grace)break;
   a.grace=.34;a.heal=6;a.hp=Math.max(0,a.hp-(b.k==='R'?2:1));
   if(b.k==='K')a.slow=1.5;
   award(s,p,3);event(s,'tag',x,z,a.id,p.id);
   if(a.hp===0){
    lose(s,a,p);a.out=2.65;p.kos++;award(s,p,12);event(s,'ko',x,z,p.id,a.id)
   }
   break
  }
 }
}
function restore(s,p){
 Object.assign(p,{x:side(p.team)*s.d.BASE,z:[-.78,.78,-2.36,2.36][p.id>>1],y:0,
  shield:0,shieldCD:0,spawn:1.75,stun:0,pass:0,warp:0,jump:0,boots:0,boost:0,vx:0,vz:0,vy:0,cd:0,slow:0,safe:1,gear:'N',ammo:0,fire:0,dash:0,hp:p.maxHP});
 delete s.brain[p.id];event(s,'respawn',p.x,p.z,p.id)
}

function make(g,people,duration=150){
 const stage=equip(g);
 const pl=people.map((p,i)=>{
  const team=i%2;
  return {id:i,name:p.name,bot:!!p.bot,team,x:side(team)*stage.d.BASE,z:[-.78,.78,-2.36,2.36][i>>1],y:0,
   vx:0,vz:0,vy:0,fx:-side(team),fz:0,shield:0,shieldCD:0,dash:0,cd:0,boots:0,stun:0,safe:0,pass:0,jump:0,
   hp:5,maxHP:5,heal:0,points:0,xp:0,level:1,mods:[0,0,0],gear:'N',bonuses:0,ammo:0,fire:0,aim:0,anim:0,
   slow:0,boost:0,grace:0,spawn:0,out:0,kos:0,warp:0,spring:0,credit:0,goals:0,steals:0,passes:0,charge:0};
 });
 return {...stage,g,pl,duration,t:-3,score:[0,0],over:false,extra:false,seq:0,events:[],core:{x:0,z:0,owner:-1,hot:false,lock:0,loose:0,wait:0},brain:{},tick:0};
}
function event(s,k,x,z,i=-1,j=-1){
 s.events.push({n:++s.seq,k,x,z,i,j});if(s.events.length>9)s.events.shift()
}
function place(s,p,x,z){
 const blocks=(u,v)=>{const a=cell(s.walk,u,v);return a==='#'||a==='I'||a==='='&&p.y<.59};
 // Две оси раздельно, чтобы можно было скользить вдоль борта.
 for(let axis=0;axis<2;axis++){
  let a=axis?z:x,b=axis?p.x:p.z;
  const old=axis?p.z:p.x,d=Math.sign(a-old);if(!d)continue;
  const u=Math.round(a+R*d);
  const c=Math.round(b-R+.0001),e=Math.round(b+R-.0001);
  if((axis?blocks(c,u)||blocks(e,u):blocks(u,c)||blocks(u,e))){
   a=u-d*(.5+R+.00001);
   if(d*(a-old)<0)a=old;
   if(axis)p.vz=0;else p.vx=0;
  }
  if(axis)p.z=a;else p.x=a;
 }
}
function lane(g,a,b,low=false){
 const l=Math.ceil(dist(a,b)*4);
 for(let j=1;j<l;j++){
  const c=cell(g,a.x+(b.x-a.x)*j/l,a.z+(b.z-a.z)*j/l);
  if(c==='#'||c==='I'||(low&&c==='='))return false;
 }
 return true;
}
function receiver(s,p){
 let best=0,q=null;
 for(const v of s.pl)if(v.team===p.team&&v!==p&&!v.out&&!v.stun){
  const d=dist(v,p);if(d>8.5||d<.45||!lane(s.walk,v,p))continue;
  const dot=((v.x-p.x)*p.fx+(v.z-p.z)*p.fz)/d;
  const weight=1.6+dot-d*.065;
  if(weight>best){best=weight;q=v}
 }
 return q;
}
function target(s,p){
 const {STATION,BASE}=s.d;
 if(s.core.hot)return {x:side(p.team)*BASE,z:0};
 return {x:0,z:(Math.abs(p.z)<.1?(p.id%4<2?-1:1):Math.sign(p.z))*STATION};
}
const pulse=t=>t>0&&t%5>3.7;
function bot(s,p){
 const {X,Z,W,H}=s.d,idx=(x,z)=>(z+Z)*W+x+X;
 const c=s.core,f=s.pl[c.owner],me=p===f,ally=f&&f.team===p.team;
 const b=s.brain[p.id]??={};
 if(b.next>s.tick)return [b.x,b.z,0];
 b.next=s.tick+6;
 let aim=c;
 if(me){
  if(!c.hot&&!b.dest)b.dest=target(s,p);
  aim=c.hot?target(s,p):b.dest;
 }else{
  b.dest=null;
  if(ally){
   // Один напарник предлагает пас, другой закрывает маршрут соперника.
   const goal=target(s,f);
   const rival=s.pl.filter(v=>v.team!==p.team&&!v.out).sort((a,b)=>dist(f,a)-dist(f,b))[0];
   aim=(p.id>>1)%2===0&&rival&&dist(f,rival)<5?rival:
    {x:clamp((goal.x+f.x)*.5+(p.id<4?1:-1)*1.8,1-X,X-1),z:clamp((goal.z+f.z)*.5+Math.sin(p.id*2)*2,1-Z,Z-1)};
  }else if(f){
   const d=dist(p,f);
   aim={x:f.x+f.vx*Math.min(.31,d*.043),z:f.z+f.vz*Math.min(.31,d*.043)};
  }else if(c.wait>.1||!c.hot&&c.loose===0&&Math.abs(c.x)<.01&&p.id>=4&&Math.abs(p.x)>4){
   aim={x:side(p.team)*2,z:p.id<6?-5:5};
  }
 }
 if(!me){
  const supply=s.items.filter(i=>!i.wait&&dist(p,i)<(p.hp<=2&&i.k==='H'?5.2:1.55)&&(!p.ammo||i.k==='H'||i.k==='X')&&(p.hp<p.maxHP||i.k!=='H')&&(i.k!=='X'||p.level<5));
  if(supply.length&&dist(p,aim)>2.35)aim=supply[0]
 }
 let goal=aim;
 const sx=Math.round(p.x),sz=Math.round(p.z),gx=clamp(Math.round(aim.x),-X,X),gz=clamp(Math.round(aim.z),-Z,Z);
 // Поиск маршрута с диагоналями. Низкие барьеры можно перепрыгнуть.
 if(dist(p,aim)>.9){
  const costs=new Float32Array(W*H).fill(1e6),parent=new Int16Array(W*H).fill(-1);
  const from=idx(sx,sz),to=idx(gx,gz);let end=from,md=1e5;
  const q=[from];costs[from]=0;
  for(let n=0;n<q.length;n++){
   const k=q[n],x=k%W-X,z=Math.floor(k/W)-Z;
   const md1=Math.hypot(x-gx,z-gz);if(md1<md){md=md1;end=k}
   if(costs[k]>=costs[to])continue;
   for(const [dx,dz] of steps){
    const u=x+dx,v=z+dz,r=cell(s.walk,u,v),w=idx(u,v);
    if(r==='#'||r==='I'||dx*dz&&('#=I'.includes(cell(s.walk,x,v))||'#=I'.includes(cell(s.walk,u,z))))continue;
    const cost=costs[k]+(dx*dz?1.414:1)+(r==='='?1.6:r==='!'?1.9:r==='>'?-.25:0);
    if(cost>=costs[w]-.0001)continue;
    costs[w]=cost;parent[w]=k;q.push(w);
   }
  }
  if(end!==from){
   while(parent[end]!==from&&parent[end]>=0)end=parent[end];
   goal={x:end%W-X,z:Math.floor(end/W)-Z};
   if(lane(s.walk,p,aim,true)&&dist(p,aim)<4.5&&[-.3,.3].every(t=>lane(s.walk,{x:p.x+t,z:p.z+t},{x:aim.x+t,z:aim.z+t},true)&&lane(s.walk,{x:p.x+t,z:p.z-t},{x:aim.x+t,z:aim.z-t},true)))goal=aim;
  }
 }
 let x=goal.x-p.x,z=goal.z-p.z,d=Math.hypot(x,z)||1;x/=d;z/=d;
 let flags=0;
 if(cell(s.walk,p.x+x*.98,p.z+z*.98)==='='||cell(s.walk,p.x+x*.7,p.z+z*.7)==='!'&&(s.t%5)>3)flags|=1;
 const closest=s.pl.filter(v=>v.team!==p.team&&!v.out).sort((a,b)=>dist(a,p)-dist(b,p))[0];
 if(me&&!p.shieldCD&&closest&&closest.dash&&dist(p,closest)<2.05&&((s.tick>>4)+(p.id>>1))%4!==0)flags|=8;
 if(!p.cd&&((f&&!ally&&dist(p,f)<2.8&&dist(p,f)>.45)||me&&dist(p,aim)>2.6||!f&&dist(p,c)>5&&s.tick>18+p.id*2))flags|=2;
 if(me&&closest&&dist(p,closest)<2.1&&!p.pass){
  const v=receiver(s,p);if(v&&dist(v,aim)<dist(p,aim)-1.4)flags|=4;
 }
 if(!p.fire&&closest&&dist(p,closest)<8.6)flags|=16;
 if(p.points){const a=[0,1,2].filter(j=>p.mods[j]<2);flags|=32<<a[(p.level+(p.id>>1))%a.length]}
 b.x=x;b.z=z;return [x,z,flags]
}
function reset(s,wait){
 Object.assign(s.core,{x:0,z:0,hot:false,owner:-1,lock:0,loose:0,wait});
}
function step(s,inputs={}){
 if(s.over)return;
 s.t+=DT;if(s.t<0)return;s.tick++;
 const c=s.core,{STATION,BASE}=s.d;
 if(!s.extra&&s.t>=s.duration){
  if(s.score[0]!==s.score[1]){s.over=true;return}
  s.extra=true;event(s,'extra',0,0)
 }
 if(s.t>=s.duration+45){s.over=true;return}
 c.wait=Math.max(0,c.wait-DT);c.lock=Math.max(0,c.lock-DT);
 for(const v of s.items)v.wait=Math.max(0,v.wait-DT);
 for(const p of s.pl){
  if(p.out>0){p.out=Math.max(0,p.out-DT);if(!p.out)restore(s,p);continue}
  for(const k of ['heal','fire','anim','warp','spring','grace','spawn','slow','boost','credit','dash','cd','boots','stun','safe','pass','jump','shield','shieldCD'])p[k]=Math.max(0,p[k]-DT);
  if(p.hp<p.maxHP&&!p.heal){p.hp++;p.heal=2}
  let [x,z,flags,ax,az]=p.bot?bot(s,p):(inputs[p.id]||[0,0,0]);
  const l=Math.hypot(x,z);if(l>1){x/=l;z/=l}
  if(flags&224)improve(s,p,flags&32?0:flags&64?1:2);
  if(p.stun){x=z=flags=0}
  if(l>.05&&!p.dash&&!p.stun){p.fx=x/Math.hypot(x,z);p.fz=z/Math.hypot(x,z)}
  const under=cell(s.walk,p.x,p.z);
  if(under==='^'&&!p.spring&&p.y<.2){p.vy=9.7;p.spring=1.5;p.jump=.8;event(s,'lift',p.x,p.z,p.id)}
  if((flags&1)&&(p.y===0||under==='='&&p.y===.62)&&!p.jump){p.vy=6.9;p.jump=.72;event(s,'jump',p.x,p.z,p.id)}
  if((flags&8)&&!p.shieldCD&&!p.shield&&!p.dash){
   p.shield=1.1;p.shieldCD=7;event(s,'shield',p.x,p.z,p.id)
  }
  if((flags&2)&&!p.cd&&!p.shield){
   p.dash=.19;p.cd=p.bot?botTuning.dashCooldown:2.5;
   event(s,'rush',p.x,p.z,p.id)
  }
  if((flags&4)&&c.owner===p.id&&!p.pass){
   const v=receiver(s,p);
   if(v){c.owner=v.id;v.pass=1.2;v.safe=.42;p.passes++;if(!p.credit){award(s,p,6);p.credit=3}v.boots=.7;event(s,'pass',p.x,p.z,p.id,v.id)}
  }
  if(flags&16)cast(s,p,ax,az);
  if(under==='>'&&p.boots<=.05&&p.y<.2){p.boots=1.04;event(s,'boost',p.x,p.z,p.id)}
  if(under==='!'&&pulse(s.t)&&!p.shield&&!p.stun&&p.y<.18&&!p.safe){
   p.stun=.54;p.dash=0;p.safe=1.4;p.vy=4.2;event(s,'zap',p.x,p.z,p.id);
  }
  p.vy-=22*DT;p.y+=p.vy*DT;
  const floor=under==='='?.62:0;if(p.y<=floor){p.y=floor;p.vy=0}
  const speed=(c.owner===p.id?4.7:5.25)*(p.boots>0||p.boost?1.42:1)*(1+p.mods[0]*.09)*(p.slow?.58:1)*(p.bot?botTuning.speed:1);
  const grip=under==='~'&&p.y<.1?.055:p.y>.1?.135:.245;
  p.vx+=(x*speed-p.vx)*grip;p.vz+=(z*speed-p.vz)*grip;
  if(p.dash){p.vx=p.fx*14;p.vz=p.fz*14}
  place(s,p,p.x+p.vx*DT,p.z+p.vz*DT);visit(s,p)
 }
 advance(s);
 for(let i=0;i<s.pl.length;i++)for(let j=i+1;j<s.pl.length;j++){
  const p=s.pl[i],q=s.pl[j],d=dist(p,q);if(p.out||q.out||d>.87||Math.abs(p.y-q.y)>.78)continue;
  if(p.team!==q.team&&Boolean(p.dash)!==Boolean(q.dash)){
   const a=p.dash?p:q,b=p.dash?q:p;
   if(b.shield){
    a.dash=0;a.stun=.26;a.vx=-a.fx*6;a.vz=-a.fz*6;event(s,'block',b.x,b.z,b.id,a.id)
   }else if(!b.safe&&!b.spawn){
    b.stun=.4;b.safe=1.05;b.vx=a.fx*8;b.vz=a.fz*8;
    event(s,'hit',b.x,b.z,b.id,a.id);
    lose(s,b,a);
   }
  }
  if(d<.7){
   const u=(.702-d)*.5,dx=d?(q.x-p.x)/d:1,dz=d?(q.z-p.z)/d:0;
   place(s,p,p.x-dx*u,p.z-dz*u);place(s,q,q.x+dx*u,q.z+dz*u)
  }
 }
 if(c.owner===-1&&!c.wait){
  if(c.loose>0&&(c.loose-=DT)<=0){reset(s,.5);event(s,'reset',0,0)}
  if(!c.lock&&!c.wait){
   let best=null,dd=.76;
   for(let j=0;j<s.pl.length;j++){
    const p=s.pl[(j+s.tick+s.score[0]+s.score[1])%s.pl.length];
    const d=dist(p,c);if(!p.out&&!p.stun&&p.y<1&&d<dd){best=p;dd=d}
   }
   if(best){c.owner=best.id;c.loose=0;best.safe=.5;event(s,'grab',best.x,best.z,best.id)}
  }
 }
 const f=s.pl[c.owner];
 if(f){
  c.x=f.x;c.z=f.z;
  if(!c.hot&&Math.hypot(f.x,Math.abs(f.z)-STATION)<1.43){
   c.hot=true;f.charge++;award(s,f,15);f.boots=1.1;event(s,'power',f.x,f.z,f.id);
  }
  if(c.hot&&Math.hypot(f.x-side(f.team)*BASE,f.z)<1.65){
   s.score[f.team]++;f.goals++;for(const m of s.pl)if(m.team===f.team)award(s,m,m===f?30:8);event(s,'goal',f.x,f.z,f.id,f.team);
   reset(s,1.75);if(s.extra)s.over=true;
  }
 }
}
function pack(s){
 const round=v=>Math.round(v*1000)/1000;
 return {d:s.d,gates:s.gates,bricks:s.bricks,items:s.items.map(v=>({...v,wait:round(v.wait)})),
  shots:s.shots.map(({n,k,i,x,z,y})=>({n,k,i,x:round(x),z:round(z),y:round(y)})),t:round(s.t),tick:s.tick,duration:s.duration,extra:s.extra,over:s.over,score:s.score,core:s.core,
  pl:s.pl.map(p=>Object.fromEntries(Object.entries(p).map(([k,v])=>[k,typeof v==='number'?round(v):v]))),events:s.events.slice(-9)}
}
const api={loot,levels,mods,dims,sizes,X,Z,W,H,DT,BASE,STATION,names,clamp,dist,side,cell,valid,fixed,preset,pulse,make,receiver,lane,step,pack};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.Polar=api;
})(globalThis);
