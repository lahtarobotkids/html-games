// Сенсорные кнопки с независимым удержанием и джойстик для движения.
function controls(parent,layout,press) {
 const active=new Map();
 function change(id,next) {
   const old=active.get(id)||[];
   active.set(id,next);
   const held=k=>[...active.values()].some(list=>list.includes(k));
   for(const k of old) if(!held(k)) press(k,false);
   for(const k of next) if(!old.includes(k)) press(k,true);
   if(!next.length) active.delete(id);
 }
 const reset=()=>{ for(const id of active.keys()) change(id,[]); parent.querySelectorAll('.held').forEach(el=>el.classList.remove('held')); };
 window.addEventListener('blur',reset);
 document.addEventListener('visibilitychange',reset);
 parent.oncontextmenu=e=>e.preventDefault();
 for(const [name,buttons] of Object.entries(layout)) {
   const group=document.createElement('div');group.className=name;parent.append(group);
   if(name==='stick'){
     group.innerHTML='<i></i>';group.ariaLabel='Движение';
     const knob=group.firstChild;
     function move(e){
       if(!group.hasPointerCapture(e.pointerId))return;
       const r=group.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*2-1,y=(e.clientY-r.top)/r.height*2-1;
       const d=Math.max(1,Math.hypot(x,y));
       knob.style.transform='translate('+x/d*80+'%,'+y/d*80+'%)';
       const codes=[];
       if(Math.abs(x)/d>.32)codes.push(x<0?'KeyA':'KeyD');
       if(Math.abs(y)/d>.32)codes.push(y<0?'KeyW':'KeyS');
       change(e.pointerId,codes);
     }
     group.onpointerdown=e=>{e.preventDefault();group.setPointerCapture(e.pointerId);move(e)};
     group.onpointermove=move;
     group.onlostpointercapture=e=>{knob.style.transform='';change(e.pointerId,[])};
   } else for(const [code,label] of Object.entries(buttons)){
     const b=document.createElement('button');b.textContent=label;b.dataset.code=code;group.append(b);
     b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);b.classList.add('held');change(e.pointerId,[code])};
     b.onlostpointercapture=e=>{b.classList.remove('held');change(e.pointerId,[])};
   }
 }
 return reset;
}
function keyboard(code,down){
 window.dispatchEvent(new KeyboardEvent(down?'keydown':'keyup',{code,bubbles:true,cancelable:true}));
}
