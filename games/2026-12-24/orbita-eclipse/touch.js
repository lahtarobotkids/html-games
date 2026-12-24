const pad=document.querySelector('.pad');
const resetPad=controls(pad,{
 stick:{},actions:{KeyE:'Действие',Space:'Пробел'},extra:{ShiftLeft:'Бег',KeyX:'Сесть',KeyF:'Свет'},
 bar:{Digit1:'1',Digit2:'2',Digit3:'3',KeyR:'Риф',KeyQ:'Отвлечь',KeyM:'Карта',KeyC:'Камеры',Escape:'Ⅱ'},
 ending:{KeyE:'Далее',Digit1:'1',Digit2:'2',Digit3:'3',Backspace:'↶',KeyR:'Выбор',KeyN:'Сначала'}
},keyboard);
const syncPad=()=>{
 pad.classList.toggle('final',!!finale);
 if(!playing)resetPad();
};
new MutationObserver(syncPad).observe(menu,{attributes:true,attributeFilter:['hidden']});
hud.onpointerdown=e=>{hud.setPointerCapture(e.pointerId);hud.prev=[e.clientX,e.clientY]};
hud.onpointermove=e=>{
 if(!playing||finale||chart||mini||cam>=0||capture||!hud.hasPointerCapture(e.pointerId))return;
 yaw+=(e.clientX-hud.prev[0])*.008;pitch=clamp(pitch-(e.clientY-hud.prev[1])*.006,-1.16,1.16);
 hud.prev=[e.clientX,e.clientY]
};
addEventListener('blur',()=>{keys.clear();if(playing)pause()});
if(matchMedia('(any-pointer:coarse),(max-width:760px)').matches)document.querySelector('article p:last-of-type').textContent='Левый круг — ходить. Веди пальцем по экрану для обзора. Во время погони удерживай «Бег». Для широкого обзора поверни телефон.';
