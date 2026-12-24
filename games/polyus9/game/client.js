'use strict';
const $=q=>document.querySelector(q),P=Polar,teams=['Лёд','Пламя'],palette=['#46f4ff','#ff8a40'],gold='#ffd051';
const arenas=['Порт • 25×17','Разряд • 33×21','Орбита • 41×25','Меридиан • 81×51','Моя арена'];
let isHost=false,want=false,room=null,myId=0,live=false;
let config={number:0,g:P.preset(0),time:150,size:8},custom=null,muted=false,AC=null;
let firing=false,cursor=null,tap=null;
let first=false,yaw=0,lookDrag=null;
const inHelmet=()=>first&&!wide&&!!s?.pl[myId]&&!failedGPU;
let s=null,view=null,failedGPU=false,mode='menu',paused=false,wide=false,low=false,zoom=14,pre=null,arrival=0,lastEv=0,previous=0,simTime=0,flash=null,pressed={},flags=0,joy=[0,0],until=0,tipTimer;
const hud=$('#hud'),ctx=hud.getContext('2d'),world=$('#world');
const cached=(key,fallback)=>{try{return localStorage.getItem('p9a_'+key)??fallback}catch{return fallback}};
function save(key,v){try{localStorage.setItem('p9a_'+key,v)}catch{}}
try{let v=JSON.parse(cached('map','null'));if(!P.valid(v))custom=v}catch{}
function ping(text){const q=$('#toast');q.textContent=text;q.hidden=false;clearTimeout(tipTimer);tipTimer=setTimeout(()=>q.hidden=true,3100)}
const esc=x=>String(x).replace(/[&<>"']/g,v=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[v]));
function sound(f=440,d=.09,v=.035,type='sine',end=f){
 if(!AC||muted)return;
 const t=AC.currentTime,o=AC.createOscillator(),gain=AC.createGain();
 o.type=type;o.frequency.value=f;o.frequency.exponentialRampToValueAtTime(end,t+d);
 gain.gain.setValueAtTime(v,t);gain.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(gain);gain.connect(AC.destination);o.start();o.stop(t+d)
}
function unlock(){
 if(!muted)try{AC??=new AudioContext();if(AC.state==='suspended')AC.resume()}catch{}
}
document.addEventListener('pointerdown',e=>{unlock();if(e.target.closest('button'))sound(620,.075,.025,'sine',920)},true);
function audio(){muted=!muted;save('mute',+muted);$('#audio').classList.toggle('off',muted);if(!muted){unlock();sound(750)}}
muted=cached('mute','0')==='1';$('#audio').classList.toggle('off',muted);$('#audio').onclick=audio;
async function fullscreen(){try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{ping('Используйте F11 для полного экрана')}}
$('#fs').onclick=fullscreen;
const button=(id,label,p='')=>'<button id="'+id+'" class="'+p+'">'+label+'</button>';
const action=(id,fn)=>{$('#'+id).onclick=fn};
function clearAim(){
 firing=false;cursor=null;tap=null;lookDrag=null;
 if(document.pointerLockElement===world)document.exitPointerLock()
}
const empty=()=>{clearAim();pressed={};flags=0;joy=[0,0];$('#stick div').style.transform=''};
let back=()=>menu(),panelType='';
function panel(title,sub,content,close,large=false,type=''){
 empty();panelType=type;$('#shade').hidden=false;const box=$('#panel');box.className=large?'large':'';
 box.innerHTML='<div class="bar"><div><div class="eyebrow">'+sub+'</div><h2>'+title+'</h2></div>'+(close?button('close','×','close'):'')+'</div>'+content;
 box.scrollTop=0;back=close||(()=>{});if(close){action('close',back);$('#close').setAttribute('aria-label','Закрыть')}
}
function dismiss(){$('#shade').hidden=true;panelType='';empty();back=()=>{}}
function menu(){
 mode='menu';live=false;s=null;paused=false;dismiss();$('#fight').hidden=true;$('#home').hidden=false;
 $('#foot').textContent=arenas[config.number]+'  /  '+config.size/2+' на '+config.size/2+'  /  '+clock(config.time);
 {$('#online span').textContent='Играть по сети';$('#online').className='prime';$('#solo').classList.remove('prime')}
}
function help(close){
 panel('Арсенал','ПОЛЮС-9  /  ПРАВИЛА',
 '<p>Забери золотой кристалл в центре. Проедь с ним через любую жёлтую станцию ϟ, затем вернись на свою базу. У команды «Лёд» она слева, у «Пламени» справа. За доставку — одно очко.</p>'+
 '<div class="helpgrid">'+[
 ['WASD / ← ↑','Движение. Ты отмечен белой стрелкой.'],
 ['F / мышь','Удерживай F для снежков по ближайшему сопернику с приоритетом ядра. Левой кнопкой можно направлять выстрелы на курсор.'],
 ['Кубы','Наезжай на модули. «Метель» даёт три снежка веером, «Рикошет» отскакивает от стен, «Иней» замедляет. После последнего заряда вернётся обычный снежок.'],
 ['Бонусы','Зелёный плюс чинит робота, купол защищает, турбо ускоряет, звезда даёт опыт. Ноль прочности — перезапуск на базе. Ядро останется на поле.'],
 ['1 / 2 / 3','Опыт за командную игру и попадания открывает улучшения привода, заряда или брони. До 5-го уровня. Следующий матч все начинают на равных.'],
 ['Поле','По треснувшей льдине достаточно трёх попаданий. Два портала одного цвета связаны. Фиолетовый трамплин подбросит тебя вверх.'],
 ['Пробел','Перепрыгни полосатый барьер или уклонись от рывка.'],
 ['Shift','Рывок в сторону движения. Задень соперника, чтобы выбить ядро. Заряд сохранится, подобрать может любая команда.'],
 ['Q','Щит отражает рывок и защищает от импульса на 1,1 секунды. Повторно доступен через 7 секунд. Под щитом нельзя делать рывок.'],
 ['E','Пас напарнику с меткой E на расстоянии до 8,5 клетки. Повернись в его сторону. После паса он ускорится.'],
 ['C / M','C — вид от первого лица и обратно. M — вся карта и возврат. B меняет наклон внешней камеры, колесо — масштаб.'],
 ['От 1-го лица','W/S — вперёд и назад, A/D — в стороны. Поворот мышью после щелчка по полю, стрелками ← → или пальцем. ЛКМ — по прицелу, F — автоогонь. Esc освобождает мышь.'],
 ['Esc / V / G','Меню, звук и полный экран. В сети матч продолжается, пока открыто меню.']
 ].map(([a,b])=>'<div><strong>'+a+'</strong><span>'+b+'</span></div>').join('')+'</div>'+
 '<p>Зелёные стрелки разгоняют, на льду скользишь. Розовые плиты мигают перед импульсом, который ненадолго останавливает пилота. Упавшее ядро возвращается в центр через 8 секунд. При ничьей даётся до 45 дополнительных секунд до первого очка.</p><div class="actions">'+button('ok','Понятно','prime')+'</div>',close);
 action('ok',close)
}
function options(conf){
 function sel(k,title,arr,value){return '<label>'+title+'<select id="'+k+'">'+arr.map(([id,text])=>'<option value="'+id+'" '+(id===value?'selected':'')+'>'+text+'</option>').join('')+'</select></label>'}
 return sel('arena','Арена',arenas.map((x,i)=>[i,x]).slice(0,custom||conf.number===4?5:4),conf.number)+
 sel('count','Состав команд',[2,4,6,8].map(n=>[n,n/2+' на '+n/2]),conf.size)+sel('timer','Время матча',[90,150,240].map(n=>[n,clock(n)]),conf.time)
}
function readOptions(conf){
 let number=+$('#arena').value;
 return {number,g:number===4?(custom||conf.g):P.preset(number),time:+$('#timer').value,size:+$('#count').value}
}
function nameBox(){return '<label>Позывной<input id="nickname" maxlength="14" placeholder="Пилот" value="'+esc(cached('name',''))+'"></label>'}
function nickname(){const v=$('#nickname').value.replace(/[^а-яА-ЯёЁa-zA-Z0-9 _-]/g,'').trim().slice(0,14);save('name',v);return v||'Пилот'}
function setup(){
 panel('Настроить матч','ТРЕНИРОВКА',nameBox()+options(config)+'<div class="actions">'+button('apply','Сохранить')+button('play','На старт','prime')+'</div>',menu);
 action('apply',()=>{nickname();config=readOptions(config);menu()});action('play',()=>{nickname();config=readOptions(config);solo()})
}
function solo(){
 live=false;myId=0;const g=config.g;
 const people=P.names.slice(0,config.size).map((v,i)=>({name:i?v:cached('name','')||'Пилот',bot:i>0}));
 start(P.make(g,people,config.time))
}
function start(data){
 mode='play';dismiss();s=data;paused=false;pre=null;wide=myId<0||myId>=s.pl.length;simTime=0;previous=performance.now();lastEv=s.events.at(-1)?.n||0;flash=null;
 $('#home').hidden=true;$('#fight').hidden=false;
 if(!view&&!failedGPU)try{view=makeRenderer(world)}catch{failedGPU=true;ping('Включён вид сверху. Для 3D нужна поддержка WebGL 2.')}
 $('#touch').hidden=myId<0||myId>=s.pl.length;
 first=false;syncCamera();$('#pause').textContent=isHost?'Управление':'II';
 if(s.over)results()
}
function pause(){
 if(!s||s.over)return;
 if(panelType==='pause'){resume();return}
 paused=!live;empty();
 panel(live?'Идёт сетевой матч':'Пауза',live?'ТАЙМЕР ПРОДОЛЖАЕТ ИДТИ':'ТРЕНИРОВКА',
 '<div class="actions">'+button('resume','Продолжить','prime')+button('how','Правила')+'</div><div class="actions">'+button('mute',muted?'Включить звук':'Выключить звук')+button('screen','Полный экран')+'</div><div class="actions">'+button('leave',isHost?'Остановить матч и вернуться в зал':'Выйти в меню')+'</div>',resume,false,'pause');
 action('resume',resume);action('how',()=>help(pause));action('mute',()=>{audio();$('#mute').textContent=muted?'Включить звук':'Выключить звук'});action('screen',fullscreen);action('leave',exit)
}
function resume(){dismiss();paused=false;previous=performance.now()}
function exit(){
 if(isHost){send({kind:'stop'});return}
 if(live||want)disconnect();menu()
}
function rosterHTML(list,stats=false){
 return '<div class="teams">'+[0,1].map(t=>'<div class="squad"><h3>'+teams[t]+'</h3>'+list.map((p,i)=>{
 if(i%2!==t)return '';
 let tag=!stats&&isHost?'button':'div',bench=!stats&&i>=room.config.size;
 return '<'+tag+' class="slot '+(bench?'bench ':'')+(i===myId?'me':'')+'" data-slot="'+i+'">'+(i+1)+' <span>'+(p?esc(p.name):bench?'<i>Свободно</i>':'<i>Бот</i>')+'</span>'+(bench?'<small>Зритель</small>':'')+
 (stats?'<small>'+p.goals+' / '+p.steals+' / '+p.passes+' / '+p.kos+' / '+p.level+'</small>':'')+'</'+tag+'>'
 }).join('')+'</div>').join('')+'</div>'
}
function results(){
 if(mode==='end')return;mode='end';paused=false;
 let [a,b]=s.score;const who=a===b?'Ничья':'Победа команды «'+teams[+(b>a)]+'»';
 panel(a+' : '+b+'　'+who,'ФИНИШ'+(s.extra?'   /   ДОПОЛНИТЕЛЬНОЕ ВРЕМЯ':''),
 '<p>Доставки / перехваты / пасы / отключения соперников / уровень</p>'+rosterHTML(s.pl,true)+
 '<div class="actions">'+button('out',isHost?'В зал':'Выйти в меню')+(!live||isHost?button('again','Ещё матч','prime'):'')+'</div>'+(!isHost&&live?'<p>Останься на этом экране, чтобы сыграть следующий матч с друзьями.</p>':''),null,true,'results');
 action('out',exit);if(!live||isHost)action('again',()=>live?send({kind:'begin'}):solo());sound(880,.57)
}
// Создатель комнаты ведёт симуляцию. Остальные передают только команды своего пилота.
let peer=null, uplink=null, code='', authority=null, connectTimer, tickTimer;
const links=new Set();
const peerId=k=>'lahta-polyus9-v1-'+k;
const invite=()=>location.href.split('#')[0]+'#room='+code;
const roomCode=()=>Array.from(crypto.getRandomValues(new Uint8Array(7)),x=>String(x%10)).join('');
function disconnect(){
 clearInterval(tickTimer);clearTimeout(connectTimer);
 const prev=peer;peer=null;uplink=null;authority=null;links.clear();
 want=false;live=false;room=null;isHost=false;myId=0;prev?.destroy()
}
function leaveRoom(message){
 disconnect();menu();if(message)ping(message)
}
function join(){
 const invited=location.hash.match(/^#room=(\d{7})$/)?.[1]||'';
 panel('Игра по сети','КОМНАТА НА 2–8 ИГРОКОВ',nameBox()+
 '<p>Создай комнату и отправь друзьям ссылку. Если тебя пригласили, введи код и нажми «Войти».</p>'+
 '<label>Код комнаты<input id="code" inputmode="numeric" maxlength="7" placeholder="7 цифр" value="'+invited+'"></label>'+
 '<div class="actions">'+button('connect','Войти',invited?'prime':'')+button('create','Создать комнату',invited?'':'prime')+'</div>'+
 '<p><small>Используй вымышленный позывной. Для подключения используется PeerJS. Игра идёт между браузерами. Вкладку ведущего нужно держать открытой.</small></p>',menu);
 action('connect',()=>{
  const id=$('#code').value.trim();
  if(!/^\d{7}$/.test(id)){ping('Введи семь цифр кода комнаты');$('#code').focus();return}
  connect(id)
 });
 action('create',()=>connect(''));
 $('#code').onkeydown=e=>{if(e.key==='Enter')$('#connect').click()};
}
function connect(id){
 const name=nickname();disconnect();isHost=!id;code=id||roomCode();want=true;
 panel('Соединяемся…','ПОЛЮС-9','<p>Открываем комнату '+code+'</p>',()=>leaveRoom());
 const local=peer=new Peer(peerId(isHost?code:'p-'+crypto.getRandomValues(new Uint32Array(2)).join('-')),{secure:true,debug:0});
 function fail(text){if(peer===local)leaveRoom(text)}
 connectTimer=setTimeout(()=>fail('Нет соединения. Проверь код и сеть у обоих игроков.'),22000);
 local.on('error',e=>{
  if(peer!==local)return;
  if(e.type==='peer-unavailable')return fail('Комната не найдена. Проверь код у ведущего.');
  if(e.type==='unavailable-id')return fail('Код занят. Создай комнату ещё раз.');
  if(!room)fail('Не удалось подключиться к сети. Попробуй ещё раз.');
 });
 local.on('disconnected',()=>{
  if(peer===local&&!local.destroyed)setTimeout(()=>{if(peer===local&&local.disconnected&&!local.destroyed)local.reconnect()},1500)
 });
 local.on('connection',c=>{
  if(peer!==local||!isHost||!authority||links.size>=12){c.close();return}
  links.add(c);
  const timeout=setTimeout(()=>{if(!authority?.seats.includes(c))c.close()},12000);
  c.on('data',m=>{
   if(peer!==local||!authority||!c.open||!m||typeof m!=='object')return;
   if(m.kind==='join'&&!authority.seats.includes(c)){
    clearTimeout(timeout);
    const i=authority.seats.indexOf(null);
    if(i===-1){c.send({kind:'full'});return}
    c.name=String(m.name||'').replace(/[^а-яА-ЯёЁa-zA-Z0-9 _-]/g,'').trim().slice(0,14)||'Пилот '+(i+1);
    authority.seats[i]=c;
    const player=authority.game?.pl[i];
    if(player){player.bot=false;player.name=c.name;delete authority.game.brain[i]}
    publishRoom();
    if(authority.game)c.send(snapshot('start'));
    return
   }
   if(!authority.seats.includes(c))return;
   if(m.kind==='input')command(c,m);
   if(m.kind==='project'&&!authority.game&&Date.now()-(c.saved||0)>2000&&!P.valid(m.g)){
    c.saved=Date.now();c.map=m.g;c.send({kind:'note',text:'Карта отправлена ведущему'});publishRoom()
   }
  });
  const drop=()=>{
   clearTimeout(timeout);
   if(peer!==local||!links.delete(c))return;
   const i=authority.seats.indexOf(c);if(i<0)return;
   authority.seats[i]=null;
   const player=authority.game?.pl[i];
   if(player){player.bot=true;player.name='Бот '+P.names[i];delete authority.game.brain[i]}
   publishRoom()
  };
  c.on('close',drop);c.on('error',drop)
 });
 local.on('open',()=>{
  if(peer!==local||room||uplink)return;
  if(isHost){
   clearTimeout(connectTimer);
   const owner={name};
   authority={owner,seats:[owner,...Array(7).fill(null)],game:null,config:{...config}};
   publishRoom();return
  }
  const link=uplink=local.connect(peerId(code),{serialization:'json',reliable:true});
  link.on('open',()=>link.send({kind:'join',name}));
  link.on('data',m=>{if(peer===local)receive(m)});
  link.on('error',()=>fail('Нет соединения с ведущим'));
  link.on('close',()=>fail('Соединение с ведущим закрыто'))
 })
}
function receive(m){
 if(!m||typeof m!=='object')return;
 if(m.kind==='full'){leaveRoom('Все восемь мест заняты');return}
 if(m.kind==='note'){ping(m.text);return}
 if(m.kind==='room'){
  if(!Array.isArray(m.seats)||m.seats.length!==8||!Number.isInteger(m.id)||!m.config||P.valid(m.config.g))return;
  clearTimeout(connectTimer);room=m;myId=m.id;
  if(!m.playing){
   mode='menu';live=false;s=null;$('#home').hidden=false;$('#fight').hidden=true;
   if(!['edit','projects'].includes(panelType))lobby()
  }
  return
 }
 if(!room)return;
 if(m.kind==='start'){
  live=true;start(hydrate(m.s,room.config.g));
  if(myId>=s.pl.length)ping('Ты зритель до изменения состава команд.');
 }else if(m.kind==='frame'&&live&&s){pre=s;s=hydrate(m.s,room.config.g);arrival=performance.now();if(s.over)results()}
}
function deliver(c,msg){
 if(c===authority.owner)receive(msg);
 else if(c.open&&(msg.kind!=='frame'||msg.s.over||c.dataChannel.bufferedAmount<64000))c.send(msg)
}
function publishRoom(){
 const {seats,config,game,owner}=authority;
 const roster=seats.map((c,id)=>c?{name:c.name,id}:null);
 seats.forEach((c,id)=>{
  if(c)deliver(c,{kind:'room',config,seats:roster,id,playing:!!game,projects:c===owner?seats.flatMap((p,i)=>p?.map?[{name:p.name,id:i,g:p.map}]:[]):[]})
 })
}
function command(c,m){
 if(!authority.game||!Number.isFinite(m.x)||!Number.isFinite(m.z))return;
 const norm=v=>Number.isFinite(v)?P.clamp(v,-1,1):0;
 c.input=[norm(m.x),norm(m.z),(c.input?.[2]||0)|(m.flags&255),norm(m.ax),norm(m.az)];
 c.held=!!m.held;c.last=performance.now()
}
function snapshot(kind){
 // Глубокая копия нужна и ведущему: отрисовка не должна менять симуляцию.
 return {kind,s:JSON.parse(JSON.stringify(P.pack(authority.game)))}
}
function playMatch(){
 clearInterval(tickTimer);
 const {config:co,seats}=authority;
 const players=seats.slice(0,co.size).map((c,i)=>c?{name:c.name,bot:false}:{name:'Бот '+P.names[i],bot:true});
 const game=authority.game=P.make(co.g,players,co.time);
 seats.forEach(c=>{if(c){c.input=null;c.held=false}});
 publishRoom();
 const broadcast=kind=>{const message=snapshot(kind);for(const c of seats)if(c)deliver(c,message)};
 broadcast('start');
 let last=performance.now(),bank=0,count=0;
 tickTimer=setInterval(()=>{
  const now=performance.now();bank=Math.min(bank+(now-last)/1000,.2);last=now;
  let changed=false;
  while(bank>=P.DT&&!game.over){
   const cmd={};
   seats.forEach((c,i)=>{
    if(!c?.input||now-c.last>450)return;
    cmd[i]=c.input;
    c.input=[c.input[0],c.input[1],c.held?16:0,c.input[3],c.input[4]]
   });
   P.step(game,cmd);bank-=P.DT;
   if(++count%3===0)changed=true
  }
  if(changed||game.over)broadcast('frame');
  if(game.over)clearInterval(tickTimer)
 },12)
}
function send(m){
 if(!isHost){if(uplink?.open)uplink.send(m);return}
 if(!authority)return;
 const {owner,seats,game}=authority;
 if(m.kind==='input')return command(owner,m);
 if(m.kind==='begin'&&(!game||game.over))return playMatch();
 if(m.kind==='stop'){clearInterval(tickTimer);authority.game=null;publishRoom();return}
 if(game)return;
 if(m.kind==='swap')[seats[m.a],seats[m.b]]=[seats[m.b],seats[m.a]];
 if(m.kind==='edit'){
  if(P.valid(m.g))return;
  authority.config={number:m.number,g:m.g,size:m.size,time:m.time};
  for(let i=m.size;i<8;i++){
   if(!seats[i])continue;
   const j=seats.findIndex((c,k)=>!c&&k<m.size);if(j<0)break;
   seats[j]=seats[i];seats[i]=null
  }
 }
 publishRoom()
}
function lobby(){
 const co=room.config,occupied=room.seats.filter(Boolean).length;
 panel(isHost?'Твоя комната':'Ждём старта',occupied+' / 8 В ЗАЛЕ   ·   МАТЧ '+co.size/2+' × '+co.size/2,
 '<div class="bar invite"><strong>Код <span id="roomCode">'+code+'</span></strong>'+button('share','Скопировать ссылку')+'</div>'+
 (isHost?'<p>Поделись кодом или ссылкой. Ты тоже играешь. Свободные места займут боты. Оставь вкладку открытой.</p>':'<p>Твоё место № '+(myId+1)+' · '+(myId<co.size?teams[myId%2]:'Зритель')+' · '+arenas[co.number]+' · '+clock(co.time)+'</p>')+
 rosterHTML(room.seats)+
 (isHost?'<small>Чтобы поменять игроков местами, нажми на два места.</small><div class="bar compact">'+options(co)+'</div><div class="actions">'+button('editclass','Редактор арены')+button('projects','Карты друзей · '+room.projects.length)+button('begin','Начать матч','prime')+'</div>':'<div class="actions">'+button('build','Создать карту')+'</div>')+
 '<div class="actions">'+button('quit',isHost?'Закрыть комнату':'Покинуть комнату')+'</div>',
 null,true,'lobby');
 action('share',async()=>{
  try{await navigator.clipboard.writeText(invite());ping('Ссылка скопирована')}
  catch{prompt('Скопируй ссылку на комнату',invite())}
 });
 action('quit',()=>leaveRoom());
 if(!isHost){action('build',()=>editor('student'));return}

 action('projects',projects);
 for(let id of ['arena','count','timer'])$('#'+id).onchange=()=>send({kind:'edit',...readOptions(co)});
 action('begin',()=>send({kind:'begin'}));
 action('editclass',()=>editor(true));
 let source=null;
 for(const el of document.querySelectorAll('.slot'))el.onclick=()=>{
  if(source===null){source=+el.dataset.slot;el.classList.add('on');return}
  send({kind:'swap',a:source,b:+el.dataset.slot});source=null
 }
}
const tiles={'.':['Ластик','#435d7f','×'],'#':['Стена','#edf9ff','■'],'=':['Барьер','#e7bb46','≡'],'I':['Льдина','#79ddff','◈'],'>':['Разгон','#4bffb4','»'],'~':['Лёд','#74c8f2','≈'],'!':['Импульс','#ff4076','!'],'^':['Трамплин','#c488ff','↑'],'O':['Портал 1','#ff68d9','1'],'U':['Портал 2','#72ffc2','2'],...Object.fromEntries(Object.entries(P.loot).filter(([a])=>a!=='N'))};
const explain={
 '.':'Стирает объект. Правая кнопка тоже работает как ластик.', '#':'Преграда для пилотов и снежков.', '=':'Низкий барьер. Нажми пробел, чтобы перепрыгнуть.', I:'Трескается от трёх попаданий. Можно открыть новый проход.',
 '>':'Придаёт ускорение на секунду.', '~':'Меньше сцепления, длиннее занос.', '!':'Вспышка каждые пять секунд. Прыгай или включай щит.',
 '^':'Подбрасывает робота выше обычного прыжка.', O:'Два розовых кольца переносят между собой.', U:'Независимая пара зелёных телепортов.',
 F:'Девять залпов по три снежка веером.',R:'Восемь усиленных шаров. Отскакивают от стен до двух раз.',K:'Десять ледяных шаров. Замедляют на 1,5 секунды.',
 H:'Восстанавливает три деления прочности.',T:'Прибавляет скорость на пять секунд.',S:'Защищает на три секунды и восстанавливает щит.',X:'Даёт 18 дополнительных единиц опыта.','?':'Случайный модуль или бонус.'
};
function board(c,g,x,y,w,h,grid=false,state=null){
 const D=P.dims(g),{W,H,X,Z,BASE,STATION}=D,u=w/W,v=h/H;c.save();c.translate(x,y);
 c.fillStyle='#182c48';c.fillRect(0,0,w,h);
 g.forEach((row,j)=>[...row].forEach((a,i)=>{
  if(state&&P.loot[a]&&state.items.some(p=>p.x===i-X&&p.z===j-Z&&p.wait>0))a='.';
  const keep=grid&&P.fixed(i-X,j-Z,D),col=tiles[a][1],special=P.loot[a]||a==='O'||a==='U';
  c.fillStyle=keep?'#203256':special?'#324161':col;c.fillRect(u*i,v*j,u-(grid?1:.1),v-(grid?1:.1));
  if(special){
   c.fillStyle=col;c.beginPath();c.arc((i+.5)*u,(j+.5)*v,Math.min(u,v)*.41,0,Math.PI*2);c.fill();
  }
  if(a!=='.'&&a!=='#'&&u>=13){
   c.font='900 '+Math.floor(u*.66)+'px "Segoe UI Symbol",Arial';c.fillStyle='#15183b';c.textAlign='center';c.textBaseline='middle';c.fillText(tiles[a][2],u*(i+.5),v*(j+.5))
  }
 }));
 c.translate(w/2,h/2);
 for(let [x,z,r,k,t] of [[-BASE,0,1.58,palette[0],'A'],[BASE,0,1.58,palette[1],'B'],[0,-STATION,1.39,gold,'ϟ'],[0,STATION,1.39,gold,'ϟ'],[0,0,.62,'white','']]){
  c.beginPath();c.arc(x*u,z*v,r*u,0,Math.PI*2);c.fillStyle=k;c.fill();
  if(grid||state&&u>13){c.textAlign='center';c.textBaseline='middle';c.fillStyle='#123253';c.font='900 '+(u*1.7)+'px Segoe UI';c.fillText(t,x*u,z*v)}
 }
 c.restore()
}
function projects(){
 const list=room.projects.slice();
 panel('Карты друзей','МАСТЕРСКАЯ',list.length?'<p>Выберите арену. Игроки увидят её после старта. Копия сохранится и в вашем редакторе.</p><div class="teams">'+list.map((p,i)=>'<div><canvas style="width:100%" id="art'+i+'" width="500" height="340"></canvas>'+button('take'+i,esc(p.name)+' · Выбрать')+'</div>').join('')+'</div>':'<p>Пока нет карт. В зале игрок может нажать «Создать карту», затем «Ведущему».</p>',lobby,true,'projects');
 list.forEach((v,i)=>{
  board($('#art'+i).getContext('2d'),v.g,0,0,500,340,true);
  action('take'+i,()=>{custom=v.g;save('map',JSON.stringify(custom));panelType='';send({...room.config,kind:'edit',number:4,g:custom});lobby()})
 })
}
function editor(host=false){
 const student=host==='student';
 let g=(student?(custom||room.config.g):host?room.config.g:(custom||config.g)).slice(),selected='#',undo=[],redo=[],drawing=false,origin,previousPixel,ink;
 const cancel=host?lobby:menu;
 panel('Конструктор арены',student?'КАРТА ДЛЯ ДРУЗЕЙ':host?'КАРТА ДЛЯ КОМНАТЫ':'ПОЛЮС-9  /  АРСЕНАЛ',
 '<div class="layout"><div><div class="inline compact"><select id="size" aria-label="Размер карты">'+P.sizes.map(([w,h],i)=>'<option value="'+i+'">'+w+' × '+h+'</option>').join('')+'</select><select id="tool" aria-label="Кисть"><option value="pen">Карандаш</option><option value="line">Линия</option><option value="box">Прямоугольник</option><option value="fill">Заливка</option></select>'+button('undo','↶')+button('redo','↷')+button('clear','Очистить')+'<select hidden id="magnify" aria-label="Масштаб поля" title="Масштаб поля"><option value="1">Вся карта</option><option value="2">×2</option><option value="3">×3</option></select></div><div id="mapScroll"><canvas id="design" width="1000" height="680"></canvas></div>'+
 '<div class="bar compact mirror"><label class="check"><input id="mirror" type="checkbox" checked>Слева и справа</label><label class="check"><input id="vertical" type="checkbox">Сверху и снизу</label><select id="template" aria-label="Взять за основу"><option value="">Взять за основу</option>'+arenas.slice(0,4).map((t,i)=>'<option value="'+i+'">'+t+'</option>').join('')+'</select></div><div class="inline compact">'+button('random','Новая карта')+'<span class="small" id="problem"></span></div></div>'+
 '<div><div class="palette">'+Object.entries(tiles).map(([v,[t,col,mark]],i)=>(i===0?'<h4>Поле</h4>':i===10?'<h4>Арсенал и бонусы</h4>':'')+'<button data-tile="'+v+'" title="'+explain[v]+'"><b style="background:'+col+'">'+mark+'</b>'+t+'</button>').join('')+'</div><p id="explain"></p></div></div>'+
 '<div class="actions">'+button('save','В файл')+button('load','Из файла')+button('keep',student?'Ведущему':host?'Применить для комнаты':'Сохранить',student?'prime':'')+(host?'':button('try','Играть','prime'))+'<input id="upload" type="file" accept=".json" hidden></div>',cancel,true,'edit');
 const a=$('#design'),c=a.getContext('2d');$('#undo').title='Отменить • Ctrl+Z';$('#redo').title='Вернуть • Ctrl+Y';
 const scroll=$('#mapScroll'),magnify=$('#magnify');
 magnify.onchange=()=>{
  const x=(scroll.scrollLeft+scroll.clientWidth/2)/scroll.scrollWidth;
  const y=(scroll.scrollTop+scroll.clientHeight/2)/scroll.scrollHeight;
  scroll.style.setProperty('--mag',magnify.value);
  scroll.scrollLeft=x*scroll.scrollWidth-scroll.clientWidth/2;
  scroll.scrollTop=y*scroll.scrollHeight-scroll.clientHeight/2
 };
 function show(){
  const {W,H}=P.dims(g);$('#size').value=P.sizes.findIndex(([w])=>w===W);
  if(a.width!==W*40){
   a.width=W*40;a.height=H*40;
   magnify.hidden=W!==81;magnify.value='1';scroll.classList.toggle('xl',W===81);
   scroll.style.setProperty('--mag',1);scroll.scrollTop=scroll.scrollLeft=0
  }
  board(c,g,0,0,a.width,a.height,true);
  let err=P.valid(g);$('#problem').textContent=err||'Проходы открыты · предметов '+(g.join('').match(/[FRKHTSX?]/g)||[]).length+'/48';$('#problem').style.color=err?'#ffae79':'#69f6ca';
  $('#explain').textContent=explain[selected];
  $('#undo').disabled=!undo.length;$('#redo').disabled=!redo.length;
  for(let b of document.querySelectorAll('[data-tile]'))b.classList.toggle('on',b.dataset.tile===selected)
 }
 function push(){undo.push(g.slice());redo.length=0;if(undo.length>90)undo.shift()}
 function lay(x,z,k,grid=g){
  const d=P.dims(grid);if(x<0||x>=d.W||z<0||z>=d.H||P.fixed(x-d.X,z-d.Z,d))return;
  grid[z]=grid[z].slice(0,x)+k+grid[z].slice(x+1)
 }
 function resize(i,old){
  const [w,h]=P.sizes[i],map=Array(h).fill('.'.repeat(w));
  if(old){const {X,Z}=P.dims(old);old.forEach((r,j)=>[...r].forEach((k,i)=>lay(i-X+(w-1)/2,j-Z+(h-1)/2,k,map)))}
  return map
 }
 function stamp(x,z){
  const {W,H}=P.dims(g);
  for(let i of ($('#mirror').checked?[x,W-1-x]:[x]))for(let j of ($('#vertical').checked?[z,H-1-z]:[z]))lay(i,j,ink)
 }
 function coord(e){
  const r=a.getBoundingClientRect(),d=P.dims(g);
  return [P.clamp(Math.floor((e.clientX-r.left)*d.W/r.width),0,d.W-1),P.clamp(Math.floor((e.clientY-r.top)*d.H/r.height),0,d.H-1)]
 }
 function paint(e){
  const tool=$('#tool').value,[x,z]=coord(e),[u,v]=tool==='pen'?previousPixel:origin;
  if(tool!=='pen')g=undo.at(-1).slice();
  if(tool==='box'||tool==='fill'){
   for(let i=Math.min(x,u);i<=Math.max(x,u);i++)for(let j=Math.min(z,v);j<=Math.max(z,v);j++)if(tool==='fill'||i===x||i===u||j===z||j===v)stamp(i,j);
  }else{
   const n=Math.max(Math.abs(x-u),Math.abs(z-v),1);
   for(let i=0;i<=n;i++)stamp(Math.round(u+(x-u)*i/n),Math.round(v+(z-v)*i/n))
  }
  previousPixel=[x,z];show()
 }
 for(const b of document.querySelectorAll('[data-tile]'))b.onclick=()=>{selected=b.dataset.tile;show()};
 a.oncontextmenu=e=>e.preventDefault();
 a.onpointerdown=e=>{if(drawing)return;a.setPointerCapture(e.pointerId);push();drawing=true;origin=previousPixel=coord(e);ink=e.button===2?'.':selected;paint(e)};
 a.onpointermove=e=>{if(drawing&&a.hasPointerCapture(e.pointerId))paint(e)};
 a.onlostpointercapture=()=>{drawing=false;if(student&&!P.valid(g)){custom=g.slice();save('map',JSON.stringify(g))}};
 action('undo',()=>{if(undo.length){redo.push(g);g=undo.pop()}show()});
 action('redo',()=>{if(redo.length){undo.push(g);g=redo.pop()}show()});
 action('clear',()=>{push();g=resize(+$('#size').value);show()});
 $('#size').onchange=e=>{push();g=resize(+e.target.value,g);show()};
 action('random',()=>{
  push();const n=+$('#size').value;g=P.preset(n);
  const d=P.dims(g);
  for(let j=0;j<90;j++){
   const x=Math.floor(Math.random()*d.X),z=Math.floor(Math.random()*d.H),k='##==~^>!IX?FRKTHS'[Math.floor(Math.random()*17)];
   if(g[z][x]!=='.'||g[z][d.W-1-x]!=='.')continue;
   const old=g.slice();lay(x,z,k);lay(d.W-1-x,z,k);if(P.valid(g))g=old
  }
  show()
 });
 $('#template').onchange=e=>{if(e.target.value==='')return;push();g=P.preset(+e.target.value);e.target.value='';show()};
 function ok(){const err=P.valid(g);if(err)ping(err);return !err}
 action('save',()=>{if(!ok())return;const el=document.createElement('a');el.href=URL.createObjectURL(new Blob([JSON.stringify(g)],{type:'application/json'}));el.download='Полюс-9_Арсенал.json';el.click();setTimeout(()=>URL.revokeObjectURL(el.href),5000)});
 action('load',()=>$('#upload').click());$('#upload').onchange=async e=>{try{
  const f=e.target.files[0];if(!f)return;if(f.size>8000)throw Error('Слишком большой файл');
  const v=JSON.parse(await f.text()),err=P.valid(v);if(err)throw Error(err);push();g=v;show()
 }catch{ping('Проверьте размер и формат карты «Арсенала»')}finally{e.target.value=''}};
 function keep(){
  if(!ok())return false;
  custom=g.slice();save('map',JSON.stringify(custom));config={...config,number:4,g:custom};
  if(student){panelType='';send({kind:'project',g:custom});lobby()}
  else if(host){panelType='';send({...room.config,kind:'edit',number:4,g:custom});lobby()}else menu();
  return true
 }
 action('keep',keep);if(!host)action('try',()=>{if(keep())solo()});show()
}
function clock(t){let n=Math.max(0,Math.ceil(t));return String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0')}
function watchEvents(){
 for(const e of s.events)if(e.n>lastEv){
  lastEv=e.n;let p=s.pl[e.i],me=e.i===myId,txt='';
  if(e.k==='loot'&&me){txt='Подбор   ·   '+P.loot[e.j][0];sound(694,.22,.043,'triangle',1350)}
  if(e.k==='level'&&me){txt='Уровень '+e.j+'   ·   выбери бонус';sound(425,.32,.052,'sine',1350)}
  if(e.k==='mod'&&me){txt=P.mods[e.j]+'  +1';sound(762,.23,.04,'triangle',1500)}
  if(e.k==='cast'&&me)sound(e.j==='N'?450:670,.15,.025,'triangle',108);
  if(e.k==='tag'&&e.j===myId)sound(823,.095,.025,'sine',1120);
  if(e.k==='tag'&&me)sound(175,.16,.03,'sine',62);
  if(e.k==='ko'&&(me||e.j===myId)){txt=p.name+'  →  '+s.pl[e.j].name;sound(356,.21,.03,'triangle',74)}
  if(e.k==='gate'&&me)sound(207,.5,.037,'sine',1024);
  if(e.k==='shield'&&me)sound(420,.32,.045,'triangle',950);
  if(e.k==='block'&&(me||e.j===myId)){txt='Щит отражает рывок';sound(812,.35,.052,'sine',388)}
  if(e.k==='rush'&&me)sound(380,.2,.04,'triangle',72);
  if(e.k==='jump'&&me)sound(303,.15,.035,'sine',620);
  if(e.k==='boost'&&me)sound(413,.25,.041,'sine',880);
  if(e.k==='grab'){sound(755,.22);if(me)txt='Ядро у тебя'}
  if(e.k==='pass'){sound(855,.14,.037,'sine',1282);if(me||e.j===myId)txt=p.name+' → '+s.pl[e.j].name}
  if(e.k==='zap'&&me){txt='Импульс!';sound(145,.26,.04,'sawtooth',55)}
  if(e.k==='hit'&&me)sound(115,.2,.03,'square',40);
  if(e.k==='power'){txt='Ядро заряжено';sound(531,.32,.045,'triangle',1325)}
  if(e.k==='goal'){txt=p.name+'   +1   '+teams[p.team];[440,550,660,880].forEach((n,j)=>setTimeout(()=>sound(n,.29,.05),j*90))}
  if(e.k==='drop'){txt=p.name+' выбивает ядро';sound(355,.18,.04,'triangle',92)}
  if(e.k==='extra')txt='До первой доставки!';
  if(txt)flash={text:txt,col:e.k==='goal'?palette[e.j]:gold,end:performance.now()+(e.k==='goal'?1800:950)}
 }
}
function rounded(x,y,w,h,r=10,fill='#03152cda',border=''){
 ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fillStyle=fill;ctx.fill();if(border){ctx.lineWidth=1.2;ctx.strokeStyle=border;ctx.stroke()}
}
function txt(str,x,y,sz=15,col='white',align='center',weight=750){
 ctx.font=weight+' '+sz+'px "Segoe UI",Arial,sans-serif';ctx.fillStyle=col;ctx.textAlign=align;ctx.textBaseline='middle';ctx.fillText(String(str),x,y)
}
function mapView(data,x,y,w,h,big){
 board(ctx,data.walk,x,y,w,h,false,data);
 const u=w/data.d.W,v=h/data.d.H,point=(a,b)=>[x+w/2+a*u,y+h/2+b*v];
 if(big)for(let q of data.shots){const [x,z]=point(q.x,q.z);rounded(x-3,z-3,6,6,3,P.loot[q.k][1])}
 for(let p of data.pl){
  if(p.out)continue;
  const [a,b]=point(p.x,p.z);
  ctx.fillStyle=palette[p.team];ctx.strokeStyle=p.id===myId?'white':'#04122b';ctx.lineWidth=p.id===myId?2.3:1.6;
  ctx.beginPath();ctx.arc(a,b,big?u*.47:4,0,Math.PI*2);ctx.fill();ctx.stroke();
  if(p.id===myId&&inHelmet()){
   ctx.save();ctx.translate(a,b);ctx.rotate(yaw);ctx.beginPath();
   ctx.moveTo(6,-4);ctx.lineTo(14,0);ctx.lineTo(6,4);ctx.fillStyle='white';ctx.fill();ctx.restore()
  }
  if(big){txt(p.id+1,a,b,Math.max(11,u*.44),'#102345');txt(p.name,a,b-u*.81,12,p.id===myId?gold:'white')}
 }
 let c=data.core;
 if(!c.wait){let [a,b]=point(c.x,c.z);ctx.save();ctx.translate(a,b-(big&&c.owner>=0?u*1.41:0));ctx.rotate(.7854);rounded(-6,-6,12,12,1,gold,'white');ctx.restore()}
}
function kitHUD(data,me,w,h,small,touch){
 const perk=$('#perks');
 perk.hidden=!me||!me.points||data.over||data.t<0||me.out>0;
 if(!me)return;
 const t=me.team,tk=palette[t],weap=P.loot[me.gear];
 if(!perk.hidden){
  let key=me.level+'-'+me.points+'-'+me.mods.join('');
  if(key!==perk.dataset.prev){
   perk.dataset.prev=key;$('#level').textContent='УРОВЕНЬ '+me.level+'   /   ВЫБЕРИ УЛУЧШЕНИЕ   +'+me.points;
   for(let j=0;j<3;j++){
    const el=$('#mod'+j);el.disabled=me.mods[j]>=2;
    el.innerHTML='<b>'+(j+1)+'</b> '+P.mods[j]+' '+me.mods[j]+'/2<small>'+(el.disabled?'Максимум':['+9% скорость','−13% интервал','+1 прочность'][j])+'</small>'
   }
  }
 }
 const next=P.levels[me.level],last=P.levels[me.level-1],progress=next?(me.xp-last)/(next-last):1;
 const gear=weap[0]+'  '+(me.ammo||'∞');
 if(!small){
  rounded(17,15,212,115,13,'#050e26ed','#5f7ea671');
  txt(me.name,30,34,16,tk,'left');txt('УР. '+me.level,215,34,13,gold,'right');
  let dx=186/me.maxHP;
  for(let i=0;i<me.maxHP;i++)rounded(30+i*dx,50,dx-3,9,2,i<me.hp?(me.hp<=2?'#ff5362':'#4ff7b1'):'#364859');
  rounded(30,68,186,5,2,'#303451');rounded(30,68,Math.max(1,186*progress),5,2,gold);
  txt((next?me.xp+' / '+next+' XP':'МАКС. УРОВЕНЬ')+'   ·   '+me.kos+' КО',30,86,12,'#c7d8f6','left');
  txt(gear,30,112,16,weap[1],'left');txt('F / ЛКМ',214,112,12,'#e1edff','right');
  if(me.fire>0)rounded(166,122,Math.max(1,48*(1-me.fire/(weap[4]*(1-.13*me.mods[1])))),2,1,weap[1]);
  const status=me.boost?'ТУРБО '+me.boost.toFixed(1):me.slow?'ЗАМОРОЗКА':me.spawn?'ЗАЩИТА':me.shield?'КУПОЛ':'';
  if(status){rounded(17,137,123,26,6);txt(status,78,150,12,me.slow?'#79f8ff':'#ddfd68')}
 }else{
  let top=w<570?77:9;
  rounded(6,top,153,49,9);txt(gear,13,top+13,11,weap[1],'left');txt('УР. '+me.level,151,top+13,11,gold,'right');
  for(let i=0;i<me.maxHP;i++)rounded(13+i*139/me.maxHP,top+23,139/me.maxHP-3,6,2,i<me.hp?'#63ffc6':'#484e5e');
  rounded(13,top+36,139,4,2,'#45405c');rounded(13,top+36,Math.max(1,139*progress),4,2,gold)
 }
 if(me.out>0){rounded(w/2-127,h/2-38,254,76,15,'#070d29eb','#ef8ce8');txt('ПЕРЕЗАПУСК',w/2,h/2-14,13,'#ffb7ff');txt(me.out.toFixed(1)+' с',w/2,h/2+13,23)}
 if(me.grace>.15){ctx.strokeStyle='#ff474c88';ctx.lineWidth=12;ctx.strokeRect(0,0,w,h)}
}
function hydrate(state,g){
 state.g=g;state.walk=g.slice();
 for(let b of state.bricks)if(!b.hp){const z=b.z+state.d.Z,x=b.x+state.d.X;state.walk[z]=state.walk[z].slice(0,x)+'.'+state.walk[z].slice(x+1)}
 return state
}
function aimDir(){
 if(inHelmet())return firing?[Math.cos(yaw),Math.sin(yaw)]:[0,0];
 if(!cursor||!s?.pl[myId])return [0,0];
 const p=s.pl[myId];let dx,dz;
 if(!failedGPU&&view){let [x,z]=view.unproject(...cursor);dx=x-p.x;dz=z-p.z}
 else{const w=hud.clientWidth,h=hud.clientHeight;let l=Math.max(180,Math.min(w*.96,(h-134)*s.d.W/s.d.H));dx=(cursor[0]-w/2)*s.d.W/l-p.x;dz=(cursor[1]-h/2)*s.d.W/l-p.z}
 const len=Math.hypot(dx,dz)||1;return [dx/len,dz/len]
}
function overlay(data,now){
 let w=hud.clientWidth,h=hud.clientHeight,pr=Math.min(devicePixelRatio,1.5);
 if(hud.width!==Math.round(w*pr)||hud.height!==Math.round(h*pr)){hud.width=Math.round(w*pr);hud.height=Math.round(h*pr)}
 ctx.setTransform(pr,0,0,pr,0,0);ctx.clearRect(0,0,w,h);
 const small=w<770||h<540,touch=matchMedia('(pointer:coarse)').matches;
 const me=data.pl[myId],c=data.core,f=data.pl[c.owner],pass=f&&me===f?P.receiver(data,f):null;
 const ratio=data.d.H/data.d.W,fp=inHelmet();
 if(failedGPU){let l=Math.min(w*.96,(h-134)/ratio);l=Math.max(180,l);mapView(data,(w-l)/2,(h-ratio*l)/2,l,ratio*l,true)}
 else{
  // Имя следует за шлемом. Курсор на краю экрана указывает на цель.
  const labels=[];
  // Отсчёт появляется только на ближайших площадках, когда до предмета осталось три секунды.
  if(me&&!wide)for(const v of data.items)if(v.wait>0&&v.wait<=3&&P.dist(me,v)<7.5){
   const [x,y]=view.point(v.x,.2,v.z);
   if(x>0&&x<w&&y>0&&y<h){
    rounded(x-11,y-11,22,22,11,'#08132beb',P.loot[v.k][1]);
    txt(Math.ceil(v.wait),x,y,13,P.loot[v.k][1])
   }
  }
  for(let p of [...data.pl].sort((a,b)=>(b===me)*2+(b===f)-(a===me)*2-(a===f))){
   if(p.out||fp&&(p===me||!P.lane(data.walk,me,p)))continue;
   let [x,y]=view.point(p.x,p.y+(p===f?2.72:1.84),p.z);
   if(x<0||x>w||y<0||y>h)continue;
   const self=p===me,label=(pass===p?'E  ·  ':'')+(p.bot?'':p.name+' ')+(p.bot?p.name.replace('Бот ',''):'')+(p.stun?' ✦':'');
   let size=small||wide?11:13;ctx.font='700 '+size+'px Segoe UI';let a=ctx.measureText(label).width+16;
   let originalY=y;y-=self?11:6;
   for(let j=0;j<4&&labels.some(([u,v,k])=>Math.abs(x-u)<(a+k)/2+1&&Math.abs(v-y)<21);j++)y-=22;
   if(y<16||y<originalY-80&&!self)continue;
   labels.push([x,y,a]);
   rounded(x-a/2,y-10,a,20,6,self?'#e7feff':'#05172dda',pass===p?gold:palette[p.team]);txt(label,x,y-1,size,self?'#08162c':palette[p.team]);
   rounded(x-a/2+3,y+8,a-6,3,1,'#212346');rounded(x-a/2+3,y+8,Math.max(1,(a-6)*p.hp/p.maxHP),3,1,p.hp<=2?'#ff4775':'#3bffb4');
   if(self){ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(x-6,y+12);ctx.lineTo(x,y+20);ctx.lineTo(x+6,y+12);ctx.fill()}
  }
  if(me&&!me.out&&s.t>=0&&!c.wait&&!wide){
   let goal;
   if(me!==f)goal=c;
   else if(c.hot)goal={x:P.side(me.team)*data.d.BASE,z:0};
   else goal={x:0,z:me.z<0?-data.d.STATION:data.d.STATION};
   let [u,v]=view.point(goal.x,.62,goal.z);
   const cx=w/2,cy=h/2;
   let x=u-cx,y=v-cy;
   if(fp&&(u<0||u>w||v<0||v>h)){
    const bearing=Math.atan2(goal.z-me.z,goal.x-me.x)-yaw;
    x=Math.sin(bearing)*w;y=-Math.cos(bearing)*h
   }
   const a=Math.atan2(y,x);
   const k=Math.min((cx-36)/(Math.abs(x)||1),(cy-(small?76:98))/(Math.abs(y)||1));
   if(k<1){
    ctx.save();ctx.translate(cx+x*k,cy+y*k);ctx.rotate(a);
    ctx.beginPath();ctx.moveTo(20,0);ctx.lineTo(-8,-12);ctx.lineTo(-4,0);ctx.lineTo(-8,12);ctx.closePath();
    ctx.strokeStyle='#021733';ctx.lineWidth=5;ctx.stroke();ctx.fillStyle=f===me&&c.hot?palette[me.team]:gold;ctx.fill();ctx.restore()
   }else if(f===me&&P.dist(me,goal)>1.65){
    rounded(u-29,v-9,58,18,6,'#08172ae6');txt(c.hot?'БАЗА':'ЗАРЯД',u,v,11,c.hot?palette[me.team]:gold)
   }
  }
 }
 if(fp&&me&&!me.out&&data.t>=0){
  const gap=6+me.anim*16;
  ctx.save();ctx.translate(w/2,h/2);ctx.lineCap='round';
  for(const [color,width] of [['#061326',4],['white',2]]){
   ctx.strokeStyle=color;ctx.lineWidth=width;ctx.beginPath();
   for(let i=0;i<4;i++){ctx.moveTo(gap,0);ctx.lineTo(gap+6,0);ctx.rotate(Math.PI/2)}
   ctx.stroke()
  }
  ctx.fillStyle=me.fire>0?gold:palette[me.team];ctx.beginPath();ctx.arc(0,0,2,0,Math.PI*2);ctx.fill();ctx.restore()
 }
 if(!small&&!failedGPU&&!wide){
  const k=Math.min(197,w*.158),x=w-k-24,y=h-k*ratio-24;
  rounded(x-6,y-6,k+12,k*ratio+12,10,'#07152ce5','#c1efff5e');mapView(data,x,y,k,k*ratio,false)
 }
 const x=w<590?Math.min(w/2-47,220):w/2,y=small?8:15,sw=small?150:258,sh=small?37:52;
 rounded(x-sw/2,y,sw,sh,12,'#05162bea','#b6ecff58');
 const time=data.duration+(data.extra?45:0)-Math.max(data.t,0);
 txt(clock(time),x,y+sh/2,small?18:26,time<15||data.extra?gold:'white');
 for(let i=0;i<2;i++){
  const a=x+(sw/2-(small?21:34))*P.side(i),q=small?34:59;
  rounded(a-q/2,y+4,q,sh-8,8,palette[i]);txt(data.score[i],a,y+sh/2,small?20:27,'#06182a','center',900);
 }
 let line=!me?'Обзор матча':f===me?(c.hot?'Доставь на базу '+(me.team?'B →':'← A'):'Заряди ядро на станции ϟ'):!f?'Забери ядро в центре':f.team===me.team?'Прикрой напарника':'Выбей ядро рывком';
 if(fp&&me===f&&c.hot)line='Доставь на базу '+(me.team?'B':'A');
 if(me&&me.y<.2&&P.cell(data.g,me.x+(fp?Math.cos(yaw):me.fx)*.86,me.z+(fp?Math.sin(yaw):me.fz)*.86)==='=')line=touch?'Нажми «Прыжок»':'Барьер   ·   Пробел для прыжка';
 if(!f&&c.loose>0)line='Подбери ядро';if(c.wait)line='Ядро возвращается';
 if(flash&&now<flash.end)line=flash.text;
 const b=y+sh+7;ctx.font='700 '+(small?12:15)+'px Segoe UI';const len=ctx.measureText(line).width+30;
 rounded(w/2-len/2,b,len,small?25:31,9);txt(line,w/2,b+(small?12:15),small?12:15,flash&&now<flash.end?flash.col:c.hot?gold:'white');
 kitHUD(data,me,w,h,small,touch);
 if(me){
  const t=me.team,cy=small?h-23:h-46;

  if(!touch){
   const a=small?12:21;
   rounded(a,cy-21,small?146:174,42,10);txt('SHIFT   '+(me.cd>0?me.cd.toFixed(1)+' с':'РЫВОК'),a+14,cy-3,small?13:15,'white','left');
   rounded(a+13,cy+10,(small?120:148)*Math.max(.001,1-me.cd/2.5),4,2,palette[t]);
   const q=a+(small?150:184);
   rounded(q,cy-21,131,42,10);txt('Q   '+(me.shield?'ЩИТ!':me.shieldCD>0?me.shieldCD.toFixed(1)+' с':'ЩИТ'),q+13,cy-3,small?13:15,me.shield?gold:'white','left');
   rounded(q+13,cy+10,105*Math.max(.001,1-me.shieldCD/7),4,2,palette[t]);
   if(w>650){rounded(q+141,cy-21,242,42,10);txt('Пробел  Прыжок      E  Пас',q+262,cy,15,pass?gold:'#caf4ff')}
  }else if(!$('#touch').hidden){$('[data-fire="2"]').textContent=me.cd>0?me.cd.toFixed(1):'РЫВОК';$('[data-fire="8"]').textContent=me.shieldCD>0?me.shieldCD.toFixed(1):'ЩИТ'}
 }
 if(data.t<0){
  const n=Math.ceil(-data.t);rounded(w/2-85,h/2-77,170,134,25,'#02162fce','#eaffff73');
  txt(n,w/2,h/2-29,66,'white');txt(me?teams[me.team].toUpperCase():'СТАРТ',w/2,h/2+29,20,me?palette[me.team]:gold)
 }
}

function input(){
 const k=(...ids)=>ids.some(key=>pressed[key])?1:0;
 const dir=tap||aimDir();tap=null;
 let x=k('KeyD')-k('KeyA')+joy[0],z=k('KeyS','ArrowDown')-k('KeyW','ArrowUp')+joy[1];
 if(inHelmet()){
  if(!x&&!z&&(flags&6))z=-1;
  const c=Math.cos(yaw),sn=Math.sin(yaw);
  [x,z]=[-sn*x-c*z,c*x-sn*z]
 }else x+=k('ArrowRight')-k('ArrowLeft');
 const a=[x,z,flags|(firing||pressed.KeyF?16:0),...dir];flags=0;return a
}
function transmit(){
 if(!live||mode!=='play'||!s?.pl[myId])return;
 const [x,z,f,ax,az]=input();send({kind:'input',x,z,flags:f,ax,az,held:!!(firing||pressed.KeyF)});until=performance.now()+55
}
function frame(now){
 requestAnimationFrame(frame);
 let dt=Math.min(.09,Math.max(0,(now-previous)/1000));previous=now;
 if(!s||mode!=='play'||paused)return;
 if(inHelmet())yaw+=((pressed.ArrowRight?1:0)-(pressed.ArrowLeft?1:0))*dt*2.7;
 if(live){if(now>until)transmit()}
 else{
  simTime+=dt;while(simTime>=P.DT&&!s.over){P.step(s,{0:input()});simTime-=P.DT}
 }
 watchEvents();
 let data=s;
 if(live&&pre&&pre.pl.length===s.pl.length){
  const u=P.clamp((now-arrival)/50,.01,1);
  data={...s,pl:s.pl.map((p,i)=>{
   const a=pre.pl[i];if(P.dist(p,a)>3)return p;return {...p,x:a.x+(p.x-a.x)*u,y:a.y+(p.y-a.y)*u,z:a.z+(p.z-a.z)*u}
  })};
  if(s.core.owner>=0){const f=data.pl[s.core.owner];data.core={...s.core,x:f.x,z:f.z}}
 }
 if(view)try{view.show(data,myId,wide,dt,zoom,low,inHelmet()?yaw:null)}catch(e){console.error(e);failedGPU=true;view=null;world.hidden=true;clearAim();syncCamera()}
 overlay(data,now);
 if(s.over)results()
}
function syncCamera(){
 const fp=inHelmet(),pov=$('#pov'),map=$('#wide');
 $('#fight').classList.toggle('visor',fp);
 pov.hidden=failedGPU||!s?.pl[myId];map.hidden=failedGPU;
 for(const [el,on,label,key] of [[pov,fp,fp?'Вид сверху':'От 1-го лица','C'],[map,wide,wide?'Назад':'Карта','M']]){
  el.classList.toggle('on',on);el.setAttribute('aria-pressed',String(on));
  el.querySelector('span').textContent=label;
  el.title=(el===map&&wide&&!s?.pl[myId]?'Следить за ядром':label)+' · '+key;
  el.setAttribute('aria-label',el.title)
 }
}
function toggle(){
 if(failedGPU)return;
 clearAim();wide=!wide;syncCamera()
}
function toggleFirst(){
 const p=s?.pl[myId];if(!p||failedGPU)return;
 clearAim();
 if(!first)yaw=Math.atan2(p.fz,p.fx);
 first=wide||!first;wide=false;syncCamera();
 if(first)ping(matchMedia('(pointer:coarse)').matches?'Веди пальцем по полю для поворота':'Поворот ← → или щелчок по полю и мышь · Esc отпускает мышь')
}
addEventListener('keydown',e=>{
 if(panelType==='edit'&&!$('#design').matches(':active')&&e.ctrlKey&&['KeyZ','KeyY'].includes(e.code)){e.preventDefault();$(e.code==='KeyZ'?'#undo':'#redo').click();return}
 if(e.code==='Escape'){e.preventDefault();if(!$('#shade').hidden)back();else if(mode==='play')pause();return}
 if(mode!=='play'||!$('#shade').hidden||e.repeat)return;
 const k=e.code;pressed[k]=true;
 if(['Space','ArrowLeft','ArrowUp','ArrowDown','ArrowRight','Tab'].includes(k))e.preventDefault();
 if(k==='KeyM')toggle();if(k==='KeyC')toggleFirst();
 if(k==='KeyB'&&!failedGPU){clearAim();first=wide=false;low=!low;syncCamera()}
 if(k==='KeyV')audio();if(k==='KeyG')fullscreen();
 if(k==='KeyF')flags|=16;
 if(['Digit1','Digit2','Digit3'].includes(k))flags|=32<<(Number(k.at(-1))-1);
 if(k==='Space')flags|=1;if(k.startsWith('Shift'))flags|=2;if(k==='KeyE')flags|=4;if(k==='KeyQ')flags|=8;
 transmit()
});
addEventListener('keyup',e=>{delete pressed[e.code];transmit()});
addEventListener('blur',()=>{empty();transmit();if(!live&&mode==='play'&&!paused)pause()});
$('#fight').onwheel=e=>{if(!wide&&!inHelmet())zoom=P.clamp(zoom+Math.sign(e.deltaY),10,21)};
for(let i=0;i<3;i++)action('mod'+i,()=>{flags|=32<<i;transmit()});
const arenaInput=$('#fight');
arenaInput.onpointerdown=e=>{
 if(e.target!==world&&e.target!==arenaInput)return;
 if(mode!=='play'||!$('#shade').hidden||!s?.pl[myId])return;
 if(inHelmet()){
  if(e.pointerType==='touch'||e.button===2){
   arenaInput.setPointerCapture(e.pointerId);lookDrag={id:e.pointerId,x:e.clientX};return
  }
  if(e.button!==0)return;
  if(!document.pointerLockElement&&world.requestPointerLock){
   try{world.requestPointerLock()?.catch(()=>{})}catch{}
  }
  firing=true;flags|=16;tap=aimDir();transmit();return
 }
 if(e.button!==0)return;
 arenaInput.setPointerCapture(e.pointerId);cursor=[e.clientX,e.clientY];firing=true;flags|=16;tap=aimDir();transmit()
};
arenaInput.oncontextmenu=e=>{if(inHelmet())e.preventDefault()};
arenaInput.onpointermove=e=>{
 if(lookDrag?.id===e.pointerId){
  yaw+=(e.clientX-lookDrag.x)*Math.PI/Math.min(620,innerWidth*.7);lookDrag.x=e.clientX
 }else if(firing&&arenaInput.hasPointerCapture(e.pointerId))cursor=[e.clientX,e.clientY]
};
arenaInput.onlostpointercapture=e=>{
 if(e.target!==arenaInput)return;
 if(lookDrag?.id===e.pointerId){lookDrag=null;return}
 cursor=null;firing=false;transmit()
};
document.addEventListener('mousemove',e=>{if(document.pointerLockElement===world&&inHelmet())yaw+=e.movementX*.0035});
document.addEventListener('pointerlockchange',()=>{
 if(document.pointerLockElement===world){
  if(!inHelmet()||mode!=='play'||!$('#shade').hidden)document.exitPointerLock();
  lookDrag=null
 }else if(inHelmet()){firing=false;transmit()}
});
addEventListener('mouseup',e=>{if(inHelmet()&&e.button===0){firing=false;transmit()}});
for(const b of document.querySelectorAll('[data-fire]')){
 b.onpointerdown=e=>{e.preventDefault();if(b.id==='cast'){b.setPointerCapture(e.pointerId);firing=true}flags|=+b.dataset.fire;transmit()};
 if(b.id==='cast')b.onlostpointercapture=()=>{firing=false;transmit()}
}
const stick=$('#stick');
function drag(e){let r=stick.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,z=e.clientY-r.top-r.height/2,k=Math.max(32,Math.hypot(x,z));joy=[x/k,z/k];$('#stick div').style.transform='translate('+joy[0]*32+'px,'+joy[1]*32+'px)'}
stick.onpointerdown=e=>{stick.setPointerCapture(e.pointerId);drag(e)};
stick.onpointermove=e=>{if(stick.hasPointerCapture(e.pointerId))drag(e)};
stick.onlostpointercapture=()=>{joy=[0,0];$('#stick div').style.transform=''};
action('guide',()=>help(menu));action('solo',solo);action('online',join);action('setup',setup);action('editor',()=>editor(false));
action('pause',pause);action('wide',toggle);action('pov',toggleFirst);
menu();if(/^#room=\d{7}$/.test(location.hash))join();requestAnimationFrame(frame);
