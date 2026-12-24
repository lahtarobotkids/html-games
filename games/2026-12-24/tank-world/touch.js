const pad=document.querySelector('.pad');
controls(pad,{stick:{},actions:{KeyE:'Подъём',Space:'Огонь'},extra:{ArrowUp:'Ствол ↑',ArrowDown:'↓',ShiftLeft:'Турбо'}},keyboard);
const select=document.createElement('select');
select.setAttribute('aria-label','Пересесть');
select.add(new Option('Сменить технику',''));
document.querySelectorAll('[data-type]').forEach((b,i)=>select.add(new Option(b.textContent.trim().split('\n')[0].slice(0,20),i+1)));
select.onchange=()=>{if(select.value){keyboard('Digit'+select.value,true);keyboard('Digit'+select.value,false);select.value=''}};
pad.append(select);
function aimTouch(e){
 if(e.pointerType==='mouse'||e.target.tagName!=='CANVAS')return;
 e.preventDefault();
 window.dispatchEvent(new MouseEvent('mousemove',{clientX:e.clientX,clientY:e.clientY}));
}
addEventListener('pointerdown',aimTouch);
addEventListener('pointermove',aimTouch);
if(matchMedia('(any-pointer:coarse),(max-width:760px)').matches)document.querySelector('#menu p').textContent='Синяя база — твоя. Управляй левым кругом, целься пальцем по полю и удерживай «Огонь». Для катера выбери озеро.';
