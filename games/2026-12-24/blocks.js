'use strict';
const frog=document.body.dataset.world==='frog', $=id=>document.getElementById(id);
const scene=new THREE.Scene(), camera=new THREE.PerspectiveCamera(72,1,.05,95);
const renderer=new THREE.WebGLRenderer({canvas:$('game-canvas'),antialias:false});
const canvas=renderer.domElement;
function resize(){
 renderer.setPixelRatio(Math.min(1.5,devicePixelRatio));
 renderer.setSize(innerWidth,innerHeight,false);
 camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();
}
resize();addEventListener('resize',resize);
const sun=new THREE.DirectionalLight(0xffedcd,2.1);
sun.position.set(12,21,9);
scene.add(sun,new THREE.HemisphereLight(0xfffaff,0x927c86,1.9));
scene.background=new THREE.Color();scene.fog=new THREE.Fog(0x9addea,17,42);
const box=new THREE.BoxGeometry(),matrix=new THREE.Matrix4();
const names=['Трава','Доски','Камень','Крона','Песок','Кирпич','Стекло','Свет','Вода','Базальт','Кварц','Портал','Портал','Кристалл','Ствол','Мухомор'];
const palette=['#85be46','#cc9554','#9693a4','#428950','#ebc985','#b95844','#92e6fa','#ffcd57','#32aed5','#58384d','#d5d4ff','#a65cff','#54ffbb','#ffe64c','#825232','#ed5744'];
let seed=172;function rand(){seed=(seed*16807)%2147483647;return seed/2147483647}
function texture(color,i){
 const c=document.createElement('canvas');c.width=c.height=16;
 const g=c.getContext('2d');g.fillStyle=color;g.fillRect(0,0,16,16);
 for(let j=0;j<68;j++){g.fillStyle=rand()<.5?'#ffffff22':'#0000001c';g.fillRect(rand()*16|0,rand()*16|0,i===1?6:2,i===14?6:1)}
 if(i===1||i===5)for(let y=0;y<16;y+=4){g.fillStyle='#45283b66';g.fillRect(0,y,16,1);g.fillRect(y%8?8:0,y,1,4)}
 if(i===15){g.fillStyle='white';g.fillRect(2,2,4,4);g.fillRect(11,10,3,3)}
 if(i===6||i===7||i===13){g.strokeStyle='#ffffffbc';g.strokeRect(1,1,14,14)}
 let map=new THREE.CanvasTexture(c);map.magFilter=THREE.NearestFilter;map.colorSpace=THREE.SRGBColorSpace;
 return new THREE.MeshLambertMaterial({map,transparent:i===6||i===8,opacity:i===6?.45:i===8?.72:1,emissive:[7,11,12,13].includes(i)?color:0,emissiveIntensity:.65});
}
const materials=palette.map(texture), blocks=new Map(),animals=[],meshes=[],keys=new Set();
const hitBox=new THREE.LineSegments(new THREE.EdgesGeometry(box),new THREE.LineBasicMaterial({color:0xfffbd0}));
hitBox.scale.setScalar(1.012);scene.add(hitBox);
const key=(x,y,z)=>x+','+y+','+z;
const put=(x,y,z,i)=>blocks.set(key(x,y,z),i);
const get=(x,y,z)=>blocks.get(key(x,y,z));
const solid=i=>i!==undefined&&![8,11,12,13].includes(i);
const sides=[[0,1,0],[0,-1,0],[1,0,0],[-1,0,0],[0,0,1],[0,0,-1]];
function rebuild(){
 for(const mesh of meshes){scene.remove(mesh);mesh.dispose()}meshes.length=0;
 const lists=palette.map(()=>[]);
 for(const [id,i] of blocks){
  const pos=id.split(',').map(Number);
  if(!sides.some(d=>{const a=get(pos[0]+d[0],pos[1]+d[1],pos[2]+d[2]);return a!==i&&(!solid(a)||a===6)}))continue;
  lists[i].push(pos);
 }
 lists.forEach((list,i)=>{
  if(!list.length)return;
  const mesh=new THREE.InstancedMesh(box,materials[i],list.length);
  list.forEach(([x,y,z],j)=>{matrix.makeScale(1,i===8?.82:1,1);matrix.setPosition(x,y,z);mesh.setMatrixAt(j,matrix)});
  scene.add(mesh);meshes.push(mesh);
 });
}
let realm=0,x=0,y=0,z=0,yaw=0,pitch=0,vy=0,flying=false,ground=false,active=false,slot=0,aim=null;
let elapsed=0,until=0;
const storage='lahta.blocks.2.'+document.body.dataset.world;
let saves=[{},{},{}];
try{const data=JSON.parse(localStorage.getItem(storage));if(Array.isArray(data)&&data.length===3)saves=data}catch{}
function note(msg){$('note').textContent=msg;until=elapsed+3}
function edit(id,i){
 if(i===null)blocks.delete(id);else blocks.set(id,i);
 saves[realm][id]=i;
 try{localStorage.setItem(storage,JSON.stringify(saves))}catch{note('Не удалось сохранить в этом браузере')}
 rebuild();statusLine();
}
function height(a,b){
 if(realm===2&&Math.hypot(a,b)>12&&Math.cos(a*.5)+Math.cos(b*.45)<.8)return -10;
 if(Math.abs(a)<=8&&Math.abs(b)<=11){
  if(frog&&Math.hypot(a+4,b+1)<3.8)return -1;
  return 0;
 }
 return Math.round(1.3*Math.sin(a*.42)+Math.sin(b*.5)+.6*Math.cos((a+b)*.6));
}
const paints=new Map();
function animal(a,b){
 const body=new THREE.Group();
 function part(x,y,z,w,h,d,color){
  if(!paints.has(color))paints.set(color,new THREE.MeshLambertMaterial({color}));
  const m=new THREE.Mesh(box,paints.get(color));m.scale.set(w,h,d);m.position.set(x,y,z);body.add(m)
 }
 part(0,.37,0,1,.65,.82,frog?0x87e442:0xfff3e5);
 for(let s of [-1,1]){
  part(s*.37,.12,0,.26,.25,.86,frog?0x44ad58:0x784c38);
  part(s*.29,.76,.29,.26,.28,.26,0xffffff);
  part(s*.29,.75,.43,.14,.16,.03,0x242336);
 }
 part(0,.38,.42,.46,.1,.04,0x592f3a);
 body.position.set(a,.52,b);body.userData={a,b};animals.push(body);scene.add(body)
}
function world(n){
 realm=n;seed=9821;blocks.clear();
 for(const a of animals)scene.remove(a);animals.length=0;
 for(let a=-27;a<=27;a++)for(let b=-27;b<=27;b++){
  let h=height(a,b);if(h===-10)continue;
  for(let j=-4;j<=h;j++)put(a,j,b,j<h?2:n===1?9:n===2?10:h<0?4:0);
  if(h<0&&n!==2)for(let j=h+1;j<=0;j++)put(a,j,b,n?7:8);
  if(Math.abs(a)<9&&Math.abs(b)<10||h<0||rand()>.047)continue;
  if(n){for(let j=1;j<=5;j++)put(a,h+j,b,j===5?7:9);continue}
  for(let j=1;j<=4;j++)put(a,h+j,b,14);
  for(let u=-2;u<=2;u++)for(let v=-2;v<=2;v++)for(let j=3;j<=6;j++)
   if(u*u+v*v+(j-4)**2<6)put(a+u,h+j,b+v,frog&&a%2===0?15:3);
 }
 if(!n){
  for(let a=2;a<=6;a++)for(let b=-7;b<=-3;b++){
   for(let j=1;j<=3;j++)if((a===2||a===6||b===-7||b===-3)&&!(a===4&&b===-3&&j<3))put(a,j,b,j===2&&a%2?6:1);
   put(a,4,b,5);if(a>2&&a<6)put(a,5,b,5);
  }
  animal(-2,3);animal(3,1);animal(5,4);
 }
 if(frog){
  for(const [a,b] of [[0,-3],[7,2],[-7,-6],[-5,8],[4,-9]])put(a,1,b,13);
 }else for(const a of (n?[0]:[-5,0])){
  for(let i=-1;i<=1;i++)for(let j=1;j<=4;j++)put(a+i,j,-5,i||j===4?9:a===0?11:12);
 }
 for(const [id,i] of Object.entries(saves[n]))if(i===null)blocks.delete(id);else blocks.set(id,i);
 rebuild();spawn();statusLine()
}
function spawn(){
 x=0;z=7;y=1;while(y<28&&blocked(x,y,z))y++;vy=0;yaw=0;pitch=-.28;flying=false;
}
function statusLine(){
 let found=5-[...blocks.values()].filter(i=>i===13).length;
 $('status').textContent=frog?(found===5?'Все кристаллы найдены!':'◆ '+found+' / 5') : ['Деревня','Огненная долина','Край'][realm];
}
function blocked(a,b,c){
 for(const dx of [-.26,.26])for(const dz of [-.26,.26])for(const dy of [0,.82,1.64])
 if(solid(get(Math.round(a+dx),Math.round(b+dy),Math.round(c+dz))))return true;
 return false
}
function move(dt){
 const held=k=>+keys.has(k);
 let a=held('KeyD')-held('KeyA'),b=held('KeyW')-held('KeyS');
 const speed=dt*(flying?7:held('ShiftLeft')?6:4.5)/Math.max(1,Math.hypot(a,b));
 const nx=x+(a*Math.cos(yaw)-b*Math.sin(yaw))*speed,nz=z-(b*Math.cos(yaw)+a*Math.sin(yaw))*speed;
 if(Math.abs(nx)<27&&!blocked(nx,y,z))x=nx;
 if(Math.abs(nz)<27&&!blocked(x,y,nz))z=nz;
 vy=flying?(held('Space')-held('ShiftLeft'))*6:ground&&held('Space')?7:Math.max(-18,vy-19*dt);
 ground=false;
 if(!blocked(x,y+vy*dt,z))y=Math.min(y+vy*dt,32);
 else{ground=vy<0;vy=0}
 if(y<-8)spawn();
 const i=get(Math.round(x),Math.round(y+.5),Math.round(z));
 if(i===11||i===12){world(realm?0:i===11?1:2);note('Шагни в портал, чтобы вернуться')}
 if(i===13)dig(false,key(Math.round(x),Math.round(y+.5),Math.round(z)));
}
const dir=new THREE.Vector3();
function trace(){
 camera.getWorldDirection(dir);let prev=null;
 for(let l=.05;l<7;l+=.045){
  const p=[Math.round(x+l*dir.x),Math.round(camera.position.y+l*dir.y),Math.round(z+l*dir.z)];
  const i=get(...p);
  if(i!==undefined&&i!==8)return {p,prev,i};
  prev=p;
 }
 return null
}
function dig(place,id){
 if(id){edit(id,null);return}
 if(!aim)return;
 if(place&&aim.prev){
  const [a,b,c]=aim.prev;
  if(Math.abs(x-a)<.77&&Math.abs(z-c)<.77&&b>y-.5&&b<y+2.15)return;
  if(b>26||b< -3)return;
  edit(key(a,b,c),slot)
 }else if(!place&&aim.p[1]>-4){
  if([11,12].includes(aim.i))return note('Пройди сквозь портал');
  edit(key(...aim.p),null)
 }
 aim=null
}
function select(i){
 slot=(i+8)%8;
 [...$('slots').children].forEach((el,j)=>el.classList.toggle('chosen',j===slot));
 note(names[slot])
}
for(let i=0;i<8;i++){
 let b=document.createElement('button');b.style.background=palette[i];b.title=names[i];b.textContent=i+1;b.onclick=()=>select(i);$('slots').append(b)
}
function input(k,down){
 if(!down){keys.delete(k);return}
 if(!active)return;
 keys.add(k);
 if(k==='Space'&&ground&&!flying){vy=7;ground=false}
 if(k==='KeyF'){$('fly').textContent=(flying=!flying)?'Полет':'Пешком';vy=0}
 if(k==='Escape')pause();
 if(k==='Dig'||k==='Build')dig(k==='Build');
 if(/^Digit[1-8]$/.test(k))select(+k[5]-1);
}
const clearPad=controls(document.querySelector('.pad'),{stick:{},actions:{Dig:'Копать',Build:'Ставить'},extra:{ShiftLeft:'↓',Space:'Прыжок'}},input);
addEventListener('keydown',e=>{if(e.repeat)return;if(!active&&e.code==='Enter')start();else input(e.code,true)});
addEventListener('keyup',e=>input(e.code,false));
canvas.onwheel=e=>{if(active)select(slot+Math.sign(e.deltaY))};
canvas.oncontextmenu=e=>e.preventDefault();
let drag=null;
canvas.onpointerdown=e=>{
 if(!active)return;
 if(e.pointerType==='mouse'&&document.pointerLockElement){dig(e.button===2);return}
 canvas.setPointerCapture(e.pointerId);drag={id:e.pointerId,x:e.clientX,y:e.clientY,moved:false}
};
function look(dx,dy){yaw-=dx;pitch=Math.max(-1.54,Math.min(1.54,pitch-dy))}
canvas.onpointermove=e=>{
 if(!active)return;
 if(document.pointerLockElement)return look(e.movementX*.003,e.movementY*.003);
 if(drag?.id===e.pointerId){
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y;look(dx*.006,dy*.006);drag.x=e.clientX;drag.y=e.clientY;drag.moved=true
 }
};
canvas.onpointerup=e=>{if(drag?.id===e.pointerId&&!drag.moved&&e.pointerType==='mouse')dig(e.button===2);drag=null};
function pause(){
 active=false;clearPad();keys.clear();document.body.classList.remove('play');document.exitPointerLock?.();$('play-btn').textContent='Продолжить'
}
function start(){
 active=true;document.body.classList.add('play');
 if(!navigator.maxTouchPoints)canvas.requestPointerLock?.()?.catch(()=>note('Веди мышью с зажатой кнопкой'));
}
$('play-btn').onclick=start;$('pause').onclick=pause;$('fly').onclick=()=>input('KeyF',true);
$('home').onclick=()=>{world(0);start()};
$('reset').onclick=()=>{if(confirm('Стереть постройки в этой игре и начать заново?')){saves=[{},{},{}];try{localStorage.removeItem(storage)}catch{}world(0);start()}};
addEventListener('blur',()=>{if(active)pause()});
document.addEventListener('pointerlockchange',()=>{if(!document.pointerLockElement&&active)pause()});
let last=performance.now();
function frame(t){
 const dt=Math.min(.05,(t-last)/1000);last=t;
 if(active){elapsed+=dt;move(dt)}
 const daylight=realm?1:.5+.5*Math.cos(elapsed*Math.PI/120);
 sun.intensity=daylight*2;
 scene.background.setHex([0x84cff8,0xda7655,0x594980][realm]).multiplyScalar(.1+.9*daylight);
 scene.fog.color.copy(scene.background);
 for(const a of animals){
  a.position.x=a.userData.a+Math.sin(t*.001+a.userData.b)*.7;
  a.position.y=.54+Math.max(0,Math.sin(t*.004+a.userData.a))*(frog?.42:.07);
  a.rotation.y=Math.sin(t*.001+a.userData.b)
 }
 camera.position.set(x,y+1.53,z);camera.rotation.set(pitch,yaw,0,'YXZ');
 aim=trace();hitBox.visible=!!aim&&active;if(aim)hitBox.position.set(...aim.p);
 $('note').hidden=elapsed>until;$('fly').textContent=flying?'Полёт':'Пешком';
 renderer.render(scene,camera);requestAnimationFrame(frame)
}
world(0);select(0);requestAnimationFrame(frame);
