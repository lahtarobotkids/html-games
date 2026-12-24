/* Полюс-9. Геометрия станции и пилотов. Все размеры в клетках арены. */
function makeRenderer(canvas){
 const T=THREE,P=Polar,teams=['#22f6ff','#ff762d'],ink='#081731',white='#eafaff',amber='#ffbf27';
 const gpu=new T.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance'});
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(42,1,.1,125),vec=new T.Vector3(),aim=new T.Vector3();
 scene.background=new T.Color('#5475af');scene.fog=new T.Fog('#594691',21,49);
 let seed=3819;const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const raw=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide});
 const cube=new T.BoxGeometry(1,1,1),ball=new T.SphereGeometry(.5,12,8),ice=new T.OctahedronGeometry(.5),
  cone=new T.CylinderGeometry(.02,.5,1,6),disc=new T.CylinderGeometry(.5,.5,1,12),cut=new T.CylinderGeometry(.44,.5,1,8);
 // Собираем неподвижные детали в один меш с окраской граней.
 const rounded=(()=>{let g=new T.BoxGeometry(1,1,1,4,4,4),p=g.attributes.position,v=new T.Vector3(),b=new T.Vector3();
  for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);b.copy(v).clampScalar(-.317,.317);v.sub(b).normalize().multiplyScalar(.183).add(b);p.setXYZ(i,v.x,v.y,v.z)}g.computeVertexNormals();return g})();
 function batch(){
  let pos=[],col=[];
  const m=new T.Matrix4(),v=new T.Vector3(),n=new T.Vector3(),rot=new T.Matrix4();
  function add(shape,x,y,z,w,h,d,c,ry=0,rx=0,rz=0,flat=false){
   const G=shape.attributes,k=shape.index,C=new T.Color(c);
   rot.makeRotationFromEuler(new T.Euler(rx,ry,rz,'YXZ'));m.copy(rot).scale(v.set(w,h,d)).setPosition(x,y,z);
   for(let j=0;j<(k?k.count:G.position.count);j++){
    const i=k?k.array[j]:j;
    v.fromBufferAttribute(G.position,i).applyMatrix4(m);pos.push(v.x,v.y,v.z);
    n.fromBufferAttribute(G.normal,i).transformDirection(rot);
    const f=flat?1:.59+.42*Math.max(0,.84*n.y-.47*n.x+.34*n.z)+.1*n.y;
    col.push(C.r*f,C.g*f,C.b*(flat?1:Math.min(1.25,f+.19)))
   }
  }
  function finish(){
   const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('color',new T.Float32BufferAttribute(col,3));
   pos=col=null;return new T.Mesh(geo,raw)
  }
  return {add,box:(...a)=>add(cube,...a),beam:(...a)=>add(cube,...a),finish}
 }
 const group=(parent,x=0,y=0,z=0)=>{let o=new T.Group();o.position.set(x,y,z);parent.add(o);return o};
 function texture(c){
  let map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=Math.min(4,gpu.capabilities.getMaxAnisotropy());return map
 }
 const lightMap=(()=>{let a=document.createElement('canvas');a.width=a.height=96;let c=a.getContext('2d'),g=c.createRadialGradient(48,48,0,48,48,48);g.addColorStop(0,'#fff');g.addColorStop(.31,'#ffffff87');g.addColorStop(1,'#ffffff00');c.fillStyle=g;c.fillRect(0,0,96,96);return texture(a)})();
 function glow(obj,x,y,z,r,c,k=.55){
  let o=new T.Sprite(new T.SpriteMaterial({map:lightMap,color:c,depthWrite:false,blending:T.AdditiveBlending,opacity:k}));
  o.scale.set(r,r,1);o.position.set(x,y,z);obj.add(o);return o
 }
 function ring(obj,x,y,z,r,w,c,alpha=1){
  const o=new T.Mesh(new T.RingGeometry(r-w,r,48),new T.MeshBasicMaterial({color:c,transparent:true,opacity:alpha,depthWrite:false,side:T.DoubleSide}));
  o.position.set(x,y,z);o.rotation.x=-Math.PI/2;obj.add(o);return o
 }
 function floor(g){
  const {W,H,X,Z,BASE,STATION}=P.dims(g);
  let a=document.createElement('canvas'),s=Math.min(W>41?40:72,Math.floor(gpu.capabilities.maxTextureSize/W));a.width=W*s;a.height=H*s;let c=a.getContext('2d');c.scale(s,s);c.translate(W/2,H/2);
  function circle(x,z,r,color,w=.05,from=0,to=2*Math.PI){
   c.lineWidth=w;c.strokeStyle=color;c.beginPath();c.arc(x,z,r,from,to);c.stroke()
  }
  function rect(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
  function halo(x,z,r,col){
   let g=c.createRadialGradient(x,z,0,x,z,r);g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');rect(x-r,z-r,r*2,r*2,g)
  }
  for(let z=-Z;z<=Z;z++)for(let x=-X;x<=X;x++){
   const k=P.cell(g,x,z);
   rect(x-.5,z-.5,1.005,1.005,'#223956');
   rect(x-.49,z-.49,.98,.98,['#394e79','#374874','#3b517d','#35466c'][Math.floor(rand()*4)]);
   rect(x-.47,z-.48,.92,.015,'#8dc1df87');
   if(x%2===0&&z%2===0)for(let i of [-.42,.42])for(let j of [-.42,.42])rect(x+i,z+j,.047,.047,'#233c60');
   if(k==='~'){
    rect(x-.49,z-.49,.98,.98,'#67c6eb');c.fillStyle='#beefff89';c.beginPath();c.moveTo(x-.46,z-.44);c.lineTo(x+.44,z-.4);c.lineTo(x-.15,z+.32);c.fill();
    c.strokeStyle='#d3ffff';c.lineWidth=.035;c.beginPath();c.moveTo(x-.4,z+.44);c.lineTo(x-.2,z+.02);c.lineTo(x+.37,z-.37);c.stroke()
   }
  }
  for(let i=0;i<800;i++){
   c.save();c.translate(rand()*W-W/2,rand()*H-H/2);c.rotate(rand()*Math.PI);rect(0,0,rand()*.45,.017,'#cef4ff18');c.restore()
  }
  for(let t=0;t<2;t++){
   const h=teams[t],d=P.side(t),x=BASE*d;
   halo(x,0,8,h+'6a');halo(x,1-Z,4,h+'41');halo(x,Z-1,4,h+'41');
   for(let j of [-1,1]){
    rect(t?1.9:.4-X,2.52*j,X-2.3,.035,h+'99');rect(t?2.2:.4-X,2.64*j,X-2.6,.02,'#b3d6e48f');
    for(let i=0;i<15;i++)rect(3*d+i*d*.55,j*(Z-.1),.26,.05,h);
    rect(t?.4:-X-.25,j*(Z+.27),X-.15,.075,h);
   }
   for(let i=0;i<4;i++){let u=d*(3.25+.46*i);c.beginPath();c.moveTo(u,-.28);c.lineTo(u+d*.18,0);c.lineTo(u,.28);c.strokeStyle=h+'a4';c.lineWidth=.11;c.stroke()}
   circle(x,0,2.22,'#1c344f',.18);circle(x,0,2.22,h,.075);
   halo(x,0,2.3,h+'be');circle(x,0,1.62,'#102c4d',.29);circle(x,0,1.64,h,.13);circle(x,0,1.38,'#f4fcff',.04);
   c.font='900 1.33px Arial';c.fillStyle='#f9ffffee';c.textAlign='center';c.fillText(t?'B':'A',x,.45)
  }
  for(let j=-Z;j<=Z;j++)rect(-.02,j-.25,.04,.5,'#c7e9ffc0');
  for(const z of [-STATION,0,STATION]){
   const h=z?amber:'#efefff';halo(0,z,2.5,h+'6a');
   circle(0,z,1.55,'#142d4b',.26);circle(0,z,1.54,h,.055);circle(0,z,1.1,'#1a2e48',.13);
   for(let i=0;i<12;i++)circle(0,z,1.3,h,.115,i*.5236,i*.5236+.4);
   c.save();c.translate(0,z);
   if(z){c.fillStyle='#fff0c4';c.beginPath();for(let [x,y] of [[.12,-.79],[-.52,.1],[-.08,.1],[-.23,.8],[.49,-.13],[.05,-.13]])c.lineTo(x,y);c.fill()}
   else{c.rotate(.7854);c.strokeStyle='#fbffff';c.lineWidth=.11;c.strokeRect(-.44,-.44,.88,.88)}c.restore()
  }
  for(let z=-Z;z<=Z;z++)for(let x=-X;x<=X;x++){
   const k=P.cell(g,x,z);
   if(k==='#'||k==='='){
    const a=k==='#'?.68:.27;
    rect(x-.46,z-.43,1+a,1+a*.6,'#0e203967');halo(x,z,1.25,'#040f28bd')
   }
   if(k==='^'){
    halo(x,z,1.37,'#d260ff99');circle(x,z,.45,'#ebc1ff',.085);circle(x,z,.34,'#ab36ff',.12);
    c.fillStyle='white';c.font='900 .82px Arial';c.fillText('↑',x,z+.27)
   }
   if(k==='>'||k==='!'){
    const h=k==='>'?'#4bffb4':'#ff396e';halo(x,z,1.45,h+'94');rect(x-.48,z-.48,.96,.96,'#122344');rect(x-.43,z-.43,.86,.86,h);rect(x-.37,z-.37,.74,.74,'#183955');
    c.save();c.translate(x,z);c.rotate(k==='>'?(x<0?1:-1)*Math.PI/2:0);
    for(let j of [-.12,.12]){c.beginPath();c.moveTo(-.22,j+.1);c.lineTo(0,j-.07);c.lineTo(.22,j+.1);c.strokeStyle=h;c.lineWidth=.09;c.stroke()}c.restore()
   }
  }
  const f=new T.Mesh(new T.PlaneGeometry(W,H),new T.MeshBasicMaterial({map:texture(a)}));f.rotation.x=-Math.PI/2;return f
 }
 let field,avatars=[],core,gem,lamp,hoops=[],stations=[],hazards=[],flakes,trail,trailC,trailP,trailV=[],cursor=0;
 let items=[],gates=[],blocks=[],pellets=[],tokens={};
 function emblem(k){
  if(tokens[k])return tokens[k];
  let a=document.createElement('canvas');a.width=a.height=128;
  const ctx=a.getContext('2d'),[title,c,glyph]=P.loot[k];
  ctx.fillStyle='#06102b';ctx.beginPath();ctx.roundRect(6,6,116,116,25);ctx.fill();
  ctx.strokeStyle=c;ctx.lineWidth=8;ctx.stroke();
  ctx.fillStyle=c;ctx.textAlign='center';ctx.textBaseline='middle';
  if(k==='F'||k==='R'){
   ctx.strokeStyle=c;ctx.lineWidth=10;ctx.lineCap='round';
   if(k==='F')for(let i=-1;i<=1;i++){ctx.beginPath();ctx.moveTo(64+i*10,93);ctx.lineTo(64+i*30,40);ctx.stroke()}
   else{ctx.beginPath();for(const [x,y] of [[31,90],[52,38],[76,90],[97,38]])ctx.lineTo(x,y);ctx.stroke()}
  }else if(k==='S'){
   ctx.beginPath();for(let i=0;i<6;i++)ctx.lineTo(64+Math.sin(i*Math.PI/3)*36,64+Math.cos(i*Math.PI/3)*36);ctx.closePath();ctx.stroke()
  }else{ctx.font='900 83px "Segoe UI Symbol",Arial';ctx.fillText(glyph,64,61)}
  return tokens[k]=texture(a)
 }
 function makeCollectibles(s){
  const bases=batch();items=[];gates=[];blocks=[];pellets=[];tokens={};
  s.items.forEach((v,i)=>{
   const color=P.loot[v.k][1];bases.add(disc,v.x,.037,v.z,.86,.06,.86,'#131936');
   bases.add(disc,v.x,.085,v.z,.74,.05,.74,color);
   const cube=group(field,v.x,.6,v.z),a=batch();
   a.add(rounded,0,0,0,.52,.52,.52,color,Math.PI*.25);
   cube.add(a.finish());
   const icon=new T.Sprite(new T.SpriteMaterial({map:emblem(v.k),transparent:true,depthWrite:false}));
   icon.scale.setScalar(.68);icon.position.set(0,.27,.25);cube.add(icon);
   glow(cube,0,.08,0,1.52,color,.72);
   items.push(cube);
  });
  for(const a of s.gates){
   const c=a.k==='O'?'#ff40d0':'#75ffb5';
   const z=group(field,a.x,0,a.z);
   ring(z,0,.07,0,.66,.11,c);
   ring(z,0,.15,0,.53,.06,'#ffffff');
   const u=ring(z,0,.62,0,.72,.074,c);u.rotation.x=-.48;
   glow(z,0,.5,0,2.4,c,.7);gates.push(u)
  }
  for(const block of s.bricks){
   const a=batch();
   a.add(rounded,0,.57,0,.97,1.14,.97,'#64d6fc');
   a.box(0,1.14,0,.87,.022,.87,'#abf7ff');
   for(let j=0;j<3;j++){
    a.box(-.25+j*.24,1.16,j%2?.1:-.12,.044,.02,.58,ink,j%2?.68:-.72);
    a.box(-.23+j*.22,.68,.496,.056,.61,.025,'#097bbf',0,0,j%2?.46:-.47);
   }
   let node=a.finish();node.position.set(block.x,0,block.z);blocks.push(node);field.add(node)
  }
  if(bases)field.add(bases.finish())
 }
 function updateObjects(s,t,dt){
  items.forEach((v,i)=>{const a=s.items[i];v.visible=a.wait<=0;v.position.y=.54+Math.sin(t*3+i)*.093;v.children[0].rotation.y=t*1.35+i});
  gates.forEach((v,i)=>{v.position.y=.67+.12*Math.sin(t*4.5);v.rotation.y=.55*Math.sin(t*2+i)});
  blocks.forEach((v,i)=>{let b=s.bricks[i];v.visible=!!b.hp;v.scale.y=.13*b.hp+.61});
  while(pellets.length<s.shots.length){
   const o=group(field);
   const orb=new T.Mesh(new T.IcosahedronGeometry(.167,1),new T.MeshBasicMaterial({color:white}));o.add(orb);
   const aura=glow(o,0,0,0,1.13,white,1.1);pellets.push({o,orb,aura})
  }
  pellets.forEach(({o,orb,aura},i)=>{
   const b=s.shots[i];o.visible=!!b;if(!b)return;
   let co=b.k==='N'?teams[s.pl[b.i].team]:P.loot[b.k][1];
   orb.material.color.set(co).lerp(new T.Color('#ffffff'),.29);aura.material.color.set(co);
   o.position.set(b.x,b.y,b.z);o.scale.setScalar(b.k==='R'?1.42:b.k==='F'?.77:1);
   if(dt>0)particles(b.x,b.y,b.z,co,2,.48)
  })
 }
 function build(g){
  const {W,H,X,Z,BASE,STATION}=P.dims(g);
  if(field){scene.remove(field);field.traverse(o=>{o.geometry?.dispose();if(o.material&&o.material!==raw){if(o.material.map!==lightMap)o.material.map?.dispose();o.material.dispose()}})}
  field=group(scene);avatars=[];stations=[];hazards=[];hoops=[];seed=9301;
  field.add(floor(g));
  const {box,add,finish}=batch();
  box(0,-.8,0,W+.25,1.58,H+.26,ink);
  for(let z=-Z;z<=Z;z++)for(let x=-X;x<=X;x++){
   const c=P.cell(g,x,z),d=x>0?1:0,h=teams[d];
   if(c==='#'){
    box(x,.61,z,.98,1.22,.98,'#173252');box(x,1.18,z,1,.14,1,'#9db5d4');
    box(x,1.03,z,1,.065,1,h);box(x,1.31,z,.996,.165,.996,'#dcf7ff');
    for(const i of [-1,1])box(x+i*.38,.48,z,.105,.95,1,'#395476');
    box(x,.6,z+.501,.59,.19,.02,ink);box(x,.62,z+.516,.41,.062,.025,h);
    for(let i=0;i<3;i++)box(x+(rand()-.5)*.8,1.39,z+(rand()-.5)*.7,.1+rand()*.11,.03,.13,'#c2e4fa',rand()*2);
   }
   if(c==='='){
    box(x,.26,z,.99,.52,.94,'#081d38');box(x,.44,z,1,.077,.98,'#ffc540');box(x,.55,z,.98,.11,.93,'#3a526f');
    for(let j=-1;j<2;j++)box(x+j*.29,.61,z,.14,.02,.55,'#ffcc42',.38)
   }
   if(c==='!')hazards.push(ring(field,x,.04,z,.59,.19,'#ff2b6b'));
  }
  for(let t of [0,1]){
   const d=P.side(t),col=teams[t];
   for(let j=-Z;j<=Z;j++){
    box(d*(X+.65),.27,j,.35,.55,.99,'#203d5c');
    box(d*(X+.62),.39,j,.38,.06,.93,col);box(d*(X+.62),.57,j,.38,.08,.99,'#b6d5e8');
   }
   for(let j=-X;j<=X;j++){
    const h=j?teams[+(j>0)]:amber;box(j,.13,d*(Z+.66),.99,.26,.33,'#243b5d');
    box(j,.29,d*(Z+.66),.99,.08,.33,h);
    if(!(j%4)){box(j,.45,d*(Z+.75),.41,.9,.42,ink);box(j,.81,d*(Z+.75),.32,.3,.45,h)}
   }
   for(let u of [-1,1]){
    const x=d*(X-.26),z=u*1.82;
    box(x,1.04,z,.68,2.14,.6,ink);box(x,2.13,z,.68,.12,.65,white);box(x,1.13,z,.77,1.43,.31,col);
    box(x,1,z+.32,.42,1.4,.05,'#436082');
    glow(field,x,1.76,z,2.9,col,.54);
   }
   box(d*(X-.2),2.13,0,.2,.26,3.54,col);
   const r=ring(field,BASE*d,.055,0,1.87,.11,col);stations.push(r);
   for(let j=0;j<4;j++){
    const x=(j%2?1:-1)*1.1,z=STATION*d+(j>=2?1:-1)*1.11;
    add(cut,x,.19,z,.37,.38,.37,ink);add(disc,x,.45,z,.25,.22,.25,amber);
   }
   stations.push(ring(field,0,.04,d*STATION,1.42,.13,amber));glow(field,0,.36,d*STATION,2.4,amber,.39)
  }
  // Ледяной каньон, мачты и многоярусный город за границей поля.
  for(let i=0;i<235;i++){
   const x=(rand()-.5)*Math.max(72,W+30),z=(rand()-.55)*Math.max(59,H+32);
   if(Math.abs(x)<X+3&&Math.abs(z)<Z+4)continue;
   const near=Math.max(Math.abs(x)-X-3,Math.abs(z)-Z-4)<3,w=1+rand()*2.2,y=near?-1-rand()*3:-7+rand()*12;
   if(i%3===0){add(cone,x,y-6,z,6,14,7,'#4068a2',0,.12,.17);add(cone,x-1,y-.42,z+.71,2.35,4.7,2.45,'#a9d8ff',0,.12,.17);continue}
   box(x,y-7,z,w,14,w,'#193454');box(x,y,z,w+.14,.26,w+.12,'#97c6eb');
   const h=i%4?'#3acedf':'#ff8853';box(x,y-.41,z,w+.05,.14,w+.05,h);
   for(let j=0;j<6;j++)if(rand()>.26)box(x,y-j*.7-1,z+w/2,w*.68,.18,.06,h);
   if(rand()>.6){box(x,y+.9,z,.09,2,.09,ink);box(x,y+1.97,z,.16,.28,.16,'#ff7320')}
  }
  for(let x=-X;x<=X;x+=3){
   const z=-Z-2.8;box(x,-2,z,1.32,5,1.2,'#294567');box(x,.45,z,1.45,.22,1.4,white);
   box(x,1.18,z,.13,1.5,.1,'#0b2138');box(x,1.72,z,.46,.18,.25,teams[+(x>0)]);
   for(let i=0;i<3;i++){let u=x+rand()*2-1;add(cone,u,-1,z+rand(),.88,3.7,.75,'#77c4f2',0,0,(rand()-.5)*.72)}
  }
  box(0,-.6,-Z-2.8,W+1,.36,.33,'#285282');box(0,-.31,-Z-2.8,W+1,.085,.33,'#7bf8ff');
  field.add(finish());
  core=group(field);
  const a=batch();a.add(ice,0,0,0,.82,1.09,.82,'#ffae00');a.add(ice,0,.05,.01,.58,1.25,.58,'#fff274');gem=a.finish();core.add(gem);
  for(let j of [-1,1]){const r=ring(core,0,0,0,j<0?.66:.78,.035,'#ffe580');r.rotation.x=j*.88;hoops.push(r)}
  lamp=glow(core,0,0,0,2.5,'#ff9426',.79)
 }

 function rider(team){
  let h=group(field),body=group(h),a=batch(),b=batch(),c=teams[team],coat=team?'#ff6024':'#1683ee',scarf=team?'#ffd034':'#ff6231';
  const skin=(...v)=>a.add(rounded,...v),dark='#112046';
  // Нос доски совпадает с локальным +Z. Белый шлем, цельный визор и два световых шеврона.
  skin(0,.1,0,.49,.125,1.23,dark);skin(0,.066,.015,.44,.066,1.21,c);skin(0,.165,0,.47,.055,1.17,coat);
  skin(0,.174,.61,.43,.09,.21,white,0,-.34);skin(0,.139,-.62,.45,.085,.19,c,0,.28);
  for(let j of [-1,1]){
   skin(.065*j,.25,.24*j,.31,.16,.28,white,-.36);
   skin(.085*j,.41,.19*j,.178,.33,.2,ink,.12,j*.55);skin(.087*j,.435,.22*j,.2,.16,.2,coat);
   skin(j*.32,.72,0,.22,.21,.23,white);skin(j*.4,.65,-.07,.2,.335,.2,coat,0,.3,j*.4);skin(j*.484,.51,-.08,.22,.21,.23,dark);
   skin(j*.489,.56,-.1,.235,.055,.23,c)
  }
  skin(0,.635,0,.48,.45,.37,white,.28,.14);skin(0,.52,0,.49,.13,.42,dark);
  skin(0,.684,-.2,.43,.34,.15,coat);skin(0,.71,-.287,.27,.15,.06,c);
  skin(0,.835,0,.53,.127,.48,scarf);
  skin(0,1.135,.045,.71,.602,.626,white);skin(0,1.15,.202,.7,.42,.424,'#07152b',0,-.07);
  skin(0,1.411,.05,.27,.073,.55,coat);
  for(let j of [-1,1]){
   a.add(disc,.354*j,1.129,.035,.28,.093,.28,ink,0,0,1.57);
   a.add(disc,.408*j,1.129,.035,.177,.04,.177,c,0,0,1.57);
   skin(.31*j,1.376,-.133,.096,.31,.13,coat,0,-.46,j*-.16);
   for(let v of [-1,1])a.add(cube,j*.143+v*.046,1.161,.418,.128,.043,.033,c,0,0,-v*.72,true);
  }
  b.box(.119,0,-.27,.179,.063,.63,scarf,-.27,-.26);b.box(.21,-.03,-.69,.13,.05,.35,scarf,-.09,.56);
  const hand=batch();
  hand.add(rounded,.46,.59,.19,.32,.3,.49,white);
  hand.add(disc,.461,.59,.43,.33,.13,.33,ink,0,1.571);
  hand.add(disc,.461,.59,.51,.23,.06,.23,c,0,1.571);
  body.add(hand.finish());
  let tail=b.finish();tail.position.set(0,.85,-.16);body.add(tail);body.add(a.finish());
  let shadow=new T.Mesh(new T.PlaneGeometry(1.64,1.44),new T.MeshBasicMaterial({map:lightMap,color:'#07152f',transparent:true,opacity:.96,depthWrite:false}));shadow.rotation.x=-1.57;field.add(shadow);
  const mark=ring(field,0,0,0,.58,.048,c),jet=glow(body,0,.16,-.63,.88,c,.87);
  const shield=new T.Mesh(new T.IcosahedronGeometry(.98,1),new T.MeshBasicMaterial({color:c,transparent:true,opacity:.2,depthWrite:false}));
  const shell=new T.LineSegments(new T.EdgesGeometry(shield.geometry),new T.LineBasicMaterial({color:c,transparent:true,opacity:.52,depthWrite:false}));shield.add(shell);shield.position.y=.69;h.add(shield);
  const emitter=glow(body,.46,.59,.56,.47,c,.9);
  return {h,body,shadow,tail,mark,jet,shield,emitter}
 }
 const streaks=new T.BufferGeometry(),dots=360;trailP=new Float32Array(3*dots).fill(-80);trailC=new Float32Array(dots*3);
 streaks.setAttribute('position',new T.BufferAttribute(trailP,3));streaks.setAttribute('color',new T.BufferAttribute(trailC,3));
 trail=new T.Points(streaks,new T.PointsMaterial({vertexColors:true,size:.106,depthWrite:false,transparent:true}));trail.frustumCulled=false;scene.add(trail);
 function particles(x,y,z,c,n,pow){
  const co=new T.Color(c);
  for(let j=0;j<n;j++){
   const k=cursor++%dots;trailP.set([x,y,z],k*3);co.toArray(trailC,3*k);
   trailV[k]=[(rand()-.5)*pow,rand()*pow*.61,(rand()-.5)*pow,.19+rand()*.32]
  }
 }
 const snow=new Float32Array(540*3);for(let i=0;i<snow.length;i+=3)snow.set([rand()*36-18,rand()*10,rand()*30-15],i);
 const snowGeo=new T.BufferGeometry();snowGeo.setAttribute('position',new T.BufferAttribute(snow,3));flakes=new T.Points(snowGeo,new T.PointsMaterial({size:.052,transparent:true,opacity:.8,color:'#ddfaff',depthWrite:false}));scene.add(flakes);
 // Снежкомёт рисуем в своей сцене, чтобы у стены ствол не уходил в лёд.
 const rig=new T.Scene(),lens=new T.PerspectiveCamera(68,1,.04,4),blaster=group(rig);
 const casing=batch(),light=new T.MeshBasicMaterial({color:teams[0]});
 for(const [z,r,len,col] of [[-.12,.235,.32,'#102443'],[-.26,.254,.067,white],[-.34,.208,.12,ink],[-.41,.238,.05,white]]){
  casing.add(disc,0,0,z,r,len,r,col,0,Math.PI/2)
 }
 casing.add(rounded,0,-.076,.14,.275,.27,.39,'#142d50');
 casing.add(rounded,0,.012,.09,.26,.18,.33,'#c7eafa');
 casing.box(0,.098,.08,.102,.018,.32,ink);
 casing.add(rounded,0,-.185,.285,.23,.22,.21,'#386197');
 for(const d of [-1,1]){
  casing.add(rounded,d*.125,-.025,.1,.049,.12,.27,white);
  for(let i=0;i<3;i++)casing.box(d*.149,-.021,.018+i*.061,.012,.071,.036,ink,0,-.25)
 }
 blaster.add(casing.finish());
 const coil=new T.Mesh(disc,light);coil.rotation.x=Math.PI/2;coil.scale.set(.223,.088,.223);coil.position.z=-.33;blaster.add(coil);
 const rail=new T.Mesh(cube,light);rail.scale.set(.044,.014,.21);rail.position.set(0,.111,.075);blaster.add(rail);
 const muzzle=glow(blaster,0,0,-.46,.65,white,.72);
 const sky=document.createElement('canvas');sky.width=2;sky.height=256;
 const brush=sky.getContext('2d'),fade=brush.createLinearGradient(0,0,0,256);
 fade.addColorStop(0,'#1b2457');fade.addColorStop(.33,'#7164b7');fade.addColorStop(.43,'#ffbdb4');fade.addColorStop(.6,'#5475af');
 brush.fillStyle=fade;brush.fillRect(0,0,2,256);
 const skyMap=texture(sky),normalSky=scene.background;
 let tick=0,last=0,oldg=null,shake=0,passFx=null;
 let lastFrame=0;
 function show(s,id,wide,dt,zoom,low,yaw=null){
  const fp=yaw!==null&&!!s.pl[id]&&!wide;
  if(s.g!==oldg||s.tick<lastFrame){oldg=s.g;build(s.g);makeCollectibles(s);passFx=null;aim.set(0,0,0);last=0;trailV=[];trailP.fill(-80)}
  const w=canvas.clientWidth,h=canvas.clientHeight,pr=Math.min(devicePixelRatio,1.35,1700/w);
  if(gpu.getPixelRatio()!==pr||canvas.width!==Math.floor(w*pr)||canvas.height!==Math.floor(h*pr)){gpu.setPixelRatio(pr);gpu.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}
  tick+=dt;lastFrame=s.tick;updateObjects(s,tick,dt);
  for(let i=0;i<snow.length;i+=3){snow[i+1]-=dt*(.68+i%7*.16);snow[i]+=dt*.31;if(snow[i]>18)snow[i]=-18;if(snow[i+1]<0)snow[i+1]=10}
  snowGeo.attributes.position.needsUpdate=true;
  const c=s.core,f=s.pl[c.owner];
  for(let i=0;i<stations.length;i++){
   const r=stations[i];r.material.opacity=(i%2?!c.hot:c.hot&&f&&f.team===(i>>1))?.82+Math.sin(tick*6)*.17:.24;
   r.scale.setScalar(1+.055*Math.sin(tick*4))
  }
  for(const r of hazards){r.material.opacity=P.pulse(s.t)?.96:s.t%5>2.8?.6+.39*Math.sin(tick*20):.06;r.position.y=P.pulse(s.t)?.26:.05}
  for(let j=0;j<avatars.length;j++)for(const mesh of [avatars[j].h,avatars[j].shadow,avatars[j].mark])mesh.visible=j<s.pl.length;
  for(let p of s.pl){
   let a=avatars[p.id]??=rider(p.team);const {h:b,body,shadow,mark,jet,tail}=a;
   for(const m of [a.h,a.shadow,a.mark])m.visible=!p.out&&!(fp&&p.id===id);if(p.out)continue;
   a.emitter.material.color.set(p.gear==='N'?teams[p.team]:P.loot[p.gear][1]);
   a.emitter.scale.setScalar(p.anim>0?1.12:p.ammo?.58:.19);
   a.shield.visible=p.shield>0||p.spawn>0;a.shield.rotation.y=tick*2;const mv=Math.hypot(p.vx,p.vz),dy=(p.anim>0?p.aim:Math.atan2(p.fx,p.fz))-body.rotation.y;
   b.position.set(p.x,p.y+.09+Math.sin(tick*4+p.id)*.026,p.z);
   body.rotation.y+=Math.atan2(Math.sin(dy),Math.cos(dy))*Math.min(1,dt*19);
   body.rotation.x=p.stun?-.38:p.dash?.36:-p.vy*.045;body.rotation.z=p.stun?.36:Math.sin(dy)*-.27;
   tail.rotation.y=Math.sin(tick*14+p.id)*.19;tail.rotation.x=.1+Math.sin(tick*8+p.id)*.12;
   jet.scale.setScalar(p.dash?2.45:p.boots||p.boost?1.54:.74);
   const base=P.cell(s.g,p.x,p.z)==='='?.64:.023;shadow.position.set(p.x,base,p.z);
   mark.position.set(p.x,base+.008,p.z);mark.scale.setScalar(p.id===id?1.22:p.safe?1.05:.86);mark.material.opacity=p.id===id?1:p.safe?.85:.58;
   if(mv>.55&&dt>0)particles(p.x-p.fx*.6,p.y+.14,p.z-p.fz*.6,p.dash||p.boots?teams[p.team]:'#d4faff',p.dash?6:1,1.36)
  }
  if(s.t<0)last=0;
  core.visible=!c.wait&&!(fp&&c.owner===id);core.position.set(c.x,f?f.y+2.01:1+.16*Math.sin(tick*3.1),c.z);core.scale.setScalar(f?.65:1);
  gem.rotation.y=tick*2;hoops.forEach((v,i)=>{v.rotation.z=tick*(i?2:-2);v.rotation.y=tick*(i?-1:1);v.material.color.set(c.hot?'#fffbd7':'#ffc848')});
  lamp.scale.setScalar(c.hot?4.3:2.6);
  for(const e of s.events)if(e.n>last){
   last=e.n;
   if(['ko','loot','tag','level','gate','crack','guard','lift'].includes(e.k))particles(e.x,.64,e.z,e.k==='tag'?'#ff477a':e.k==='loot'?P.loot[e.j][1]:e.k==='ko'?'#ea72ff':'#8afaff',e.k==='ko'?54:16,5.8);
   if(e.k==='pass')passFx={x:e.x,z:e.z,time:tick,to:e.j};
   if(['power','goal','drop','hit','pass','grab','zap','block','shield'].includes(e.k))particles(e.x,.84,e.z,e.k==='goal'?teams[e.j]:e.k==='zap'?'#ff5693':e.k==='block'||e.k==='shield'?teams[s.pl[e.i].team]:amber,e.k==='goal'?95:23,6);
   if(e.k==='goal'||e.k==='hit'&&e.i===id)shake=.15
  }
  if(passFx&&tick-passFx.time<.27&&passFx.to===c.owner){
   const f=(tick-passFx.time)/.27;
   core.position.x=passFx.x*(1-f)+c.x*f;core.position.z=passFx.z*(1-f)+c.z*f;
   core.position.y+=Math.sin(Math.PI*f)*1.25;
   particles(core.position.x,core.position.y,core.position.z,amber,5,1.3);
  }
  if(c.hot&&f)particles(c.x,1.12+f.y,c.z,'#ffb226',2,1.6);
  for(let j=0;j<trailV.length;j++){
   let v=trailV[j];if(!v)continue;
   if((v[3]-=dt)<0){trailP[j*3+1]=-80;trailV[j]=null;continue}
   v[1]-=dt*7;for(let i=0;i<3;i++)trailP[j*3+i]+=v[i]*dt
  }
  for(let attr of Object.values(streaks.attributes))attr.needsUpdate=true;
  const a=s.pl[id]||c,as=w/h,{X,Z}=s.d;
  const focal=wide?Math.max((Z+.8)*1.59,(X+.8)*1.38/as)*2.14:(low?zoom*.77:zoom)*Math.max(1,Math.min(1.27,1.34/as));
  const ax=wide?0:P.clamp(a.x+(a.vx||0)*.16,1.35-X,X-1.35),az=wide?0:P.clamp(a.z+(a.vz||0)*.14-.35,1.2-Z,Z-1.35);
  aim.lerp(vec.set(ax,0,az),Math.min(1,dt*9));if(wide||s.t<-2.9||Math.hypot(ax-aim.x,az-aim.z)>16)aim.set(ax,0,az);
  flakes.position.set(aim.x,0,aim.z);
  if(wide)scene.fog.near=focal+18,scene.fog.far=focal+68;else scene.fog.near=21,scene.fog.far=49;
  camera.far=Math.max(125,focal*1.65);camera.fov=fp?(as<1?82:68):42;camera.near=fp?.045:.1;
  camera.updateProjectionMatrix();scene.background=fp?skyMap:normalSky;
  if(fp){
   camera.position.set(a.x,a.y+1.12,a.z);
   camera.lookAt(a.x+Math.cos(yaw),a.y+1.0,a.z+Math.sin(yaw))
  }else{
   camera.position.set(aim.x+shake*Math.sin(tick*95),focal*(wide?.967:low?.515:.822),aim.z+focal*(wide?.26:low?.857:.57));camera.lookAt(aim)
  }
  shake=Math.max(0,shake-dt*.72);
  gpu.render(scene,camera);
  if(fp&&!a.out){
   lens.aspect=as;lens.updateProjectionMatrix();
   const kick=Math.min(1,a.anim/.24)**2,bob=Math.min(1,Math.hypot(a.vx,a.vz)/5);
   blaster.position.set(Math.min(.43,as*.27)+.009*bob*Math.sin(7*tick),-.36+.006*bob*Math.cos(14*tick),-.78+kick*.05);
   blaster.rotation.set(.19+kick*.1,.32,-.08);
   light.color.set(a.gear==='N'?teams[a.team]:P.loot[a.gear][1]);muzzle.material.color.copy(light.color);
   muzzle.material.opacity=kick*.86;
   gpu.autoClear=false;gpu.clearDepth();gpu.render(rig,lens);gpu.autoClear=true
  }
 }
 function point(x,y,z){
  vec.set(x,y,z).project(camera);
  if(vec.z>1||vec.z< -1||!Number.isFinite(vec.z))return [-1,-1];
  return [(vec.x+1)*canvas.clientWidth*.5,(1-vec.y)*canvas.clientHeight*.5]
 }
 function unproject(x,y){vec.set(2*x/canvas.clientWidth-1,1-2*y/canvas.clientHeight,.5).unproject(camera).sub(camera.position);const k=(.61-camera.position.y)/vec.y;return [camera.position.x+vec.x*k,camera.position.z+vec.z*k]}
 return {show,point,unproject}
}
