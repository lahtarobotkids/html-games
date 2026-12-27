// Один палец управляет движением, остальные — обзором и кнопками.
function installGamePad({groups,stick=true,press,look,canvas,active=()=>true}){
 if(!matchMedia('(any-pointer:coarse)').matches&&!navigator.maxTouchPoints)return;
 document.documentElement.classList.add('finger');
 const pad=document.createElement('div');pad.className='gamepad';document.body.append(pad);
 const down=new Map();
 function key(code,on){
  if(code==='More'){
   if(on)pad.classList.toggle('expanded');
   return
  }
  if(on&&code!=='Move'&&pad.querySelector('.extraPad [data-cmd="'+code+'"]'))pad.classList.remove('expanded');
  if(press?.(code,on))return;
  window.dispatchEvent(new KeyboardEvent(on?'keydown':'keyup',{code,bubbles:true,cancelable:true}))
 }
 function set(id,list){
  const was=down.get(id)||[];
  if(list.length)down.set(id,list);else down.delete(id);
  for(const k of was)if(![...down.values()].some(a=>a.includes(k)))key(k,false);
  for(const k of list)if(!was.includes(k))key(k,true)
 }
 function bind(el,fn){
  el.oncontextmenu=e=>e.preventDefault();
  el.onpointerdown=e=>{
   e.preventDefault();e.stopPropagation();
   el.setPointerCapture(e.pointerId);el.classList.add('held');fn(e)
  };
  el.onlostpointercapture=el.onpointercancel=el.onpointerup=e=>{
   set(e.pointerId,[]);el.classList.remove('held');
   if(el.firstElementChild)el.firstElementChild.style.transform=''
  };
 }
 function group(name){
  const el=document.createElement('div');el.className=name;pad.append(el);return el
 }
 if(stick){
  const el=group('movePad');el.innerHTML='<i></i>';el.ariaLabel='Движение';
  const move=e=>{
   const r=el.getBoundingClientRect(),x=(e.clientX-r.left)*2/r.width-1,y=(e.clientY-r.top)*2/r.height-1;
   const d=Math.max(1,Math.hypot(x,y));
   el.firstChild.style.transform='translate('+x/d*78+'%,'+y/d*78+'%)';
   const list=[];
   if(Math.abs(x)/d>.32)list.push(x<0?'KeyA':'KeyD');
   if(Math.abs(y)/d>.32)list.push(y<0?'KeyW':'KeyS');
   set(e.pointerId,list)
  };
  bind(el,move);el.onpointermove=e=>{if(el.hasPointerCapture(e.pointerId))move(e)}
 }
 for(const [name,buttons] of Object.entries(groups)){
  const el=group(name);
  for(const [k,text] of Object.entries(buttons)){
   const b=document.createElement('button');b.type='button';b.dataset.cmd=k;b.textContent=text;el.append(b);
   bind(b,e=>set(e.pointerId,[k]))
  }
 }
 if(look){
  let drag;
  canvas.addEventListener('pointerdown',e=>{
   if(e.pointerType==='mouse'||!active())return;
   e.preventDefault();canvas.setPointerCapture(e.pointerId);drag=e
  });
  canvas.addEventListener('pointermove',e=>{
   if(drag?.pointerId!==e.pointerId||!canvas.hasPointerCapture(e.pointerId)||!active())return;
   look(e.clientX-drag.clientX,e.clientY-drag.clientY);drag=e
  });
 }
 function clear(){for(const id of down.keys())set(id,[]);pad.querySelectorAll('.held').forEach(el=>el.classList.remove('held'))}
 window.addEventListener('blur',clear);document.addEventListener('visibilitychange',clear);
 function sync(){
  const hide=!active();
  if(pad.hidden!==hide){pad.hidden=hide;if(hide){clear();pad.classList.remove('expanded')}}
  requestAnimationFrame(sync)
 }
 sync();return pad
}
