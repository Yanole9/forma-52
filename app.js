const $=id=>document.getElementById(id),key='forma52.v1',names=['Присід','Жим','Сумо'],days=['Жим лежачи','Тяга сумо','Присідання'],tabs=['Тренування','Блоки','Контроль'],def=()=>({v:1,logs:{},delta:{},ctrl:{}})
let db=JSON.parse(localStorage.getItem(key)||'null')||def(),page=0,id=-1,week=0
function save(){try{localStorage.setItem(key,JSON.stringify(db))}catch{alert('Не вдалося зберегти. Експортуй копію журналу.')}}
const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;'),num=x=>Math.round(x*100)/100,round=x=>Math.round(x/2.5)*2.5,logs=()=>Object.entries(db.logs).filter(([i,l])=>l.done).sort((a,b)=>a[0]-b[0]),next=()=>plan.findIndex((_,i)=>!db.logs[i]?.done),bl=i=>Math.floor(i/12)
function base(i,end=false){let a=[140,115,180];for(let j=0;j<=bl(end?i-1:i);j++)a=a.map((v,k)=>v+(db.delta[j]?.[k]||0));for(let [j,l] of logs())if(+j<i)a[l.k]+=l.bump;return a.map(x=>Math.max(20,num(x)))}
function make(i){let a=base(i),groups=[],prev={};for(let [j,l] of logs())if(+j<i)for(let g of l.groups){let s=g.sets.filter(x=>x.ok);if(s.length)prev[g.name]=s}
for(let [name,k,n,reps,p,rpe] of plan[i]){
let g=groups.at(-1);if(!g||g.name!=name){g={name,k,sets:[]};groups.push(g)}
let range=reps.split('–'),w=p?round(a[k]*p/100):''
for(let j=0;j<n;j++){let old=prev[name]?.[g.sets.length]||prev[name]?.at(-1);g.sets.push({w:p?w:k<0?old?.w??'':'',r:+range[0],target:w,reps,rpe,p,ok:false,eff:'',old:old?old.w+'×'+old.r:''})}}
return {groups,done:false,k:groups[0].k,bump:0}}
const paths=['M3 9v6M6 6v12M18 6v12M21 9v6M6 12h12','M3 4h7v7H3zM14 4h7v7h-7zM3 15h7v6H3zM14 15h7v6h-7z','M4 19V9m7 10V4m7 15v-7','M6 9l6 6 6-6','M9 6l6 6-6 6','M5 12l5 5L20 7','M15 5l-7 7 7 7','M4 6h16M4 12h16M4 18h16M8 4v4m8 2v4m-8 2v4']
const ic=(i,size=22)=>'<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[i]+'"/></svg>'
let art='<svg class="art" viewBox="0 0 330 220"><defs><linearGradient id="steel" x2="0" y2="1"><stop stop-color="#5672af"/><stop offset=".26" stop-color="white"/><stop offset=".5" stop-color="#91c6ff"/><stop offset=".85" stop-color="#243867"/><stop offset="1" stop-color="#9dc2ef"/></linearGradient><linearGradient id="plate" x2="0.84" y2=".6"><stop stop-color="#bfdfff"/><stop offset=".27" stop-color="#477bf2"/><stop offset=".64" stop-color="#16369e"/><stop offset="1" stop-color="#081843"/></linearGradient></defs><g transform="translate(166 110) rotate(-28)"><rect x="-155" y="-8" width="310" height="16" fill="url(#steel)" rx="5"/>'
for(let dir of [-1,1]){art+='<g transform="scale('+dir+' 1)">';for(let [x,y] of [[70,70],[90,65],[110,47]])art+='<g transform="translate('+x+' 0)"><rect x="-12" y="-'+y+'" width="27" height="'+2*y+'" fill="url(#steel)"/><ellipse cx="-12" rx="27" ry="'+y+'" fill="url(#plate)"/><ellipse cx="11" rx="27" ry="'+y+'" fill="url(#plate)" stroke="#96e2ff" stroke-width="2"/><ellipse cx="12" rx="21" ry="'+(y-9)+'" fill="#071745" stroke="#346cf4" stroke-width="3"/></g>';art+='<rect x="121" y="-13" width="35" height="26" fill="url(#steel)"/><ellipse cx="156" rx="6" ry="13" fill="#263f75" stroke="#c8edff"/></g>'}art+='</g></svg>'
function fig(n){
let pose=/Бруси/.test(n)?'32 14 39 33 38 45 52 48M32 17L18 26 23 34M32 17 46 26 41 34M12 34H26M37 34H54M16 34V54M50 34V54':/Гіпер/.test(n)?'54 14 32 32 9 50M34 33H24L43 51M8 46L15 53M46 21L48 29':/Метелик|Зведення рук/.test(n)?'35 14 35 33 23 51M35 33L46 51M35 19L15 24 30 30M35 19L55 24 40 30':/Армійський|Жим гантелей сидячи|Жим плечима/.test(n)?'35 20 35 36 22 51M35 36L48 51M35 24L19 24 20 6H50L51 24 35 24M15 5H55':/Підтяг/.test(n)?'35 14 35 34 33 49M35 22L14 14 19 5H51L56 14 35 22':/Зведення ніг|Розведення ніг/.test(n)?'35 14 35 31 17 36 17 49M35 31L53 36 53 49M21 32H49':/Литки|Шраги/.test(n)?'35 14 35 32 28 48 35 51M35 32L42 48 49 51M22 30L35 16 48 30':/Гак|Болгарські/.test(n)?'24 16 27 36 49 35 45 50H56M14 8L23 43':/Жим на верх|Жим гантелей під/.test(n)?'18 20 31 39 49 39 55 52M23 26L39 9M13 22L26 44H47M31 9H49':/Згинання ніг лежачи/.test(n)?'12 32 34 33 48 30 54 13M10 38H55M45 13H61':/Розгинання ніг/.test(n)?'21 13 21 32 41 32 59 24M13 38H42M57 19L62 30':/Скручування|Ролик/.test(n)?'18 29 32 41 44 25 58 41M16 44H60':/Тяга блока|Тяга з опорою/.test(n)?'20 14 22 38 51 38 57 49M21 19L32 29 48 23H66':/Жим з|Жим лег/.test(n)?'17 35 39 35 52 35 62 50 M29 35 30 15 M10 41H47M17 41V53M42 41V53 M16 15H45':/Сумо|сумо/.test(n)?'31 14 41 32 23 36 13 51 M41 32 52 36 61 51M32 18V43M9 43H62':/Прис/.test(n)?'31 13 43 35 21 35 26 51 H16M33 18 23 23 31 16M13 16H55':/ногами/.test(n)?'12 22 23 43 39 27 54 33M10 30L18 49H30M49 13L60 43':/висі/.test(n)?'33 19 33 41 48 36 59 26M33 21L23 6H43L33 21M12 6H55':/Згинання ніг/.test(n)?'22 12 20 32 41 32 34 49M10 37H45M28 47L40 51':/верхнього/.test(n)?'30 21 29 39 48 39 49 52M30 23 17 8H45L30 23M30 8V2':/упором|опорою/.test(n)?'23 15 17 37 37 37 44 51M22 20 33 29 50 20M50 20H65M14 42H33':/дельта|убік/.test(n)?'35 14 35 34 25 52M35 34 45 52M7 20H63M7 16V24M63 16V24':/Розгинання/.test(n)?'26 14 28 35 21 52M28 35 37 52M27 18 33 29 45 39M45 39V4':'28 14 28 34 21 52M28 34 37 52M28 18 34 29 47 16M42 12 52 20'
let [x,y]=pose.split(' ');return '<svg width="65" height="58" viewBox="0 0 70 58" style="background:#74baff18;border-radius:15px"><circle cx="'+x+'" cy="'+(+y-6)+'" r="5" fill="#95e2ff"/><path d="M'+pose+'" fill="none" stroke="#9bdcff" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 55H60" stroke="#5683b5"/></svg>'}
function go(p,i=-1){page=p;id=i;if(i>=0){week=Math.floor(i/3);if(!db.logs[i])db.logs[i]=make(i);save()}draw();scrollTo(0,0)}
function draw(){let i=next(),total=logs().length
$('nav').innerHTML=tabs.map((n,j)=>`<button class="${j==page?'active':''}" onclick="go(${j})">${ic(j)}${n}</button>`).join('')
$('app').innerHTML=`<header><div class="flex"><span class="cyan">${ic(0,30)}</span>FORMA</div><button class="icon" aria-label="Дані" onclick="go(3)">${ic(7)}</button></header>`+(id>=0?session():page==1?blocks():page==2?control():page==3?settings():home(i,total))}
function home(i,total){let w=Math.floor(i/3)
return `<div class=row><h1>Тренування</h1><small>${total} / 156</small></div><div class=hero>${art}<div class=tag>${i<0?'ФІНІШ':'ТИЖДЕНЬ '+(w+1)+'　/　ДЕНЬ '+'АБВ'[i%3]}</div><h1>${i<0?'План виконано':days[i%3]}</h1><p>${i<0?'52 тижні':(db.logs[i]?.groups.length??new Set(plan[i].map(q=>q[0])).size)+' вправ · '+(db.logs[i]?.groups.reduce((a,g)=>a+g.sets.length,0)??plan[i].reduce((a,q)=>a+q[2],0))+' підходів'}</p><button class=primary onclick="${i<0?'go(2)':'go(0,'+i+')'}">${i<0?'Переглянути прогрес':db.logs[i]?'Продовжити тренування':'Почати тренування'}</button></div><div class=row><h2>Моя програма</h2><button class=mini onclick="week=${w};draw();document.querySelector('details[open]')?.scrollIntoView()">Поточний тиждень</button></div>`+Array.from({length:52},(_,j)=>{let a=[3*j,3*j+1,3*j+2],n=a.filter(x=>db.logs[x]?.done).length;return `<details ${j===week?'open':''} ontoggle="if(this.open)week=${j}"><summary><span>Тиждень ${j+1}</span><small class="grow">${j%4==3&&j<48?'Розвантаження':phases[Math.floor(j/4)]}</small><small class="${n==3?'teal':''}">${n}/3</small>${ic(3,18)}</summary>`+a.map((x,d)=>`<button class=day onclick="go(0,${x})"><span class=badge>${db.logs[x]?.done?ic(5):'АБВ'[d]}</span><span>${days[d]}<small>${db.logs[x]?.done?'Виконано':db.logs[x]?'Розпочато':new Set(plan[x].map(q=>q[0])).size+' вправ'}${i==x?' · Наступне':''}</small></span>${ic(4,18)}</button>`).join('')+'</details>'}).join('')}
week=Math.max(0,Math.floor(next()/3))
const cur=()=>db.logs[id],at=(g,j)=>cur().groups[g].sets[j]
let slot=-1,filterCat='Усі'
function picker(i=-1){
 slot=i
 const same=catalog.find(a=>a.name===cur().groups[i]?.name)
 filterCat=same?.cat||'Усі'
 $('query').value=''
 $('pickTitle').textContent=i<0?'Додати вправу':'Замінити вправу'
 results()
 $('picker').showModal()
}
function results(){
 let q=$('query').value.trim().toLowerCase()
 $('cats').innerHTML=['Усі',...new Set(catalog.map(a=>a.cat))].map(c=>'<button class="mini '+(filterCat===c?'active':'')+'" onclick="filterCat=this.textContent;results()">'+c+'</button>').join('')
 $('options').innerHTML=catalog.map(({name,cat,reps},j)=>{
 if((filterCat!='Усі'&&cat!=filterCat)||!name.toLowerCase().includes(q))return ''
 let used=cur().groups.some(g=>g.name===name)
 return '<button class="day" '+(used?'disabled':'')+' onclick="choose('+j+')">'+fig(name)+'<span class=grow>'+name+'<small>'+cat+' · '+reps+' повт.</small></span><span class=cyan>'+(used?'✓':'+')+'</span></button>'
 }).join('')||'<p>Спробуй іншу назву або групу м’язів.</p>'
 $('options').scrollTop=0
}
function allow(i){
 let g=cur().groups[i]
 return !g||confirm('Прибрати «'+g.name+'» лише з цього заняття?'+(g.sets.some(s=>s.ok)?' Виконані підходи цієї вправи також буде видалено.':''))
}
function removeGroup(i){
 if(!allow(i))return
 cur().groups.splice(i,1);save();draw()
}
function choose(j){
 let l=cur(),{name,reps}=catalog[j]
 if(l.groups.some(g=>g.name===name)||!allow(slot))return
 let past=logs().filter(([i])=>+i<id).flatMap(([,o])=>o.groups.filter(g=>g.name===name&&g.sets.some(x=>x.ok))).at(-1)?.sets.filter(x=>x.ok)||[]
 let planned=make(id).groups.find(g=>g.name===name)
 let fresh=planned||{name,k:-1,sets:Array.from({length:2},(_,b)=>{
 let old=past[b]||past.at(-1)
 return {w:old?.w??'',r:+reps.split('–')[0],target:'',reps,rpe:7,p:0,ok:false,eff:'',old:old?old.w+'×'+old.r:''}
 })}
 let pos=slot<0?l.groups.length:slot
 l.groups.splice(pos,slot<0?0:1,fresh)
 $('picker').close();save();draw();document.querySelectorAll('.exercise')[pos].scrollIntoView({block:'center'})
}
function restoreMain(){
 let l=cur();l.groups.unshift(make(id).groups[0]);save();draw()
}
function toolsFor(g,i){
 if(cur().done)return ''
 return '<div class="row actions">'+(g.k<0?'<button onclick="picker('+i+')">Замінити</button>':'<small>За планом</small>')+'<button onclick="removeGroup('+i+')">Видалити</button></div>'
}
function actions(l){
 if(l.done)return ''
 return '<div class="flex actions"><button class="grow" onclick="picker()">＋ Додати вправу</button>'+(l.groups.some(g=>g.k===l.k)?'':'<button onclick="restoreMain()">Повернути базову</button>')+'</div>'
}
function resetDraft(){
 if(!confirm('Повернути поточне заняття до оновленого плану? Усі його незавершені записи буде очищено.'))return
 db.logs[id]=make(id);save();draw()
}

function session(){let l=cur(),all=l.groups.flatMap(g=>g.sets),done=all.filter(x=>x.ok).length
return `<div class=flex><button class=icon onclick="go(0)">${ic(6)}</button><div><small>Тиждень ${Math.floor(id/3)+1} · День ${'АБВ'[id%3]}</small><h1>${days[id%3]}</h1></div></div><div class=track><div style="width:${done/Math.max(1,all.length)*100}%"></div></div><div class=row><small>${done} з ${all.length} підходів</small><small>${l.done?'Виконано':'Зберігається автоматично'}</small></div>`+actions(l)+l.groups.map((g,i)=>`<section class=exercise><div class=flex>${fig(g.name)}<div><h3>${esc(g.name)}</h3><small>${g.sets.length} підх. · ${g.sets.map(x=>x.reps).join(' / ')} повт.</small></div></div>${toolsFor(g,i)}${/Бруси|Підтягування/.test(g.name)?"<p>Вказуй лише додаткову вагу. Без обтяження введи 0.</p>":""}<div class=set><small>№</small><small>кг</small><small>Повтори</small><small>RPE</small>${ic(5,17)}</div>`+g.sets.map((x,j)=>{
let step=f=>`<div class=step><button aria-label="Зменшити" onclick="adjust(${i},${j},'${f}',-1)">−</button><input aria-label="${f=='r'?'Повтори':'Вага'}" inputmode=decimal value="${x[f]}" onchange="edit(this,${i},${j},'${f}')"><button aria-label="Збільшити" onclick="adjust(${i},${j},'${f}',1)">+</button></div>`
return `<div class="set ${x.ok?'done':''}"><small>${j+1}</small>${step('w')}${step('r')}<input inputmode=decimal placeholder="${x.rpe}" value="${x.eff}" aria-label="Фактичний RPE" onchange="edit(this,${i},${j},'eff')"><button aria-label="Виконано" class=check onclick="mark(${i},${j})">${ic(5)}</button></div><small>${x.target?'План '+x.target+' кг · ':''}${x.reps} повт. · до RPE ${x.rpe}${x.old?' · Було '+esc(x.old):''}</small>`}).join('')+(l.done?'':`<div class=row style="margin-top:12px"><button class=mini onclick="extra(${i},1)">+ Підхід</button><button class=mini onclick="extra(${i},0)">− Останній</button></div>`)+'</section>').join('')+actions(l)+`<textarea placeholder="Нотатка про тренування" oninput="cur().note=this.value;save()">${esc(l.note)}</textarea>`+(l.done?`<p>Зміна бази за заняття: +${l.bump} кг</p><button class=primary onclick="reopen()">Редагувати результат</button>`:`<p>Для підвищення бази вкажи фактичний RPE першого важкого підходу. Сірі цифри показують межу.</p><button class=primary onclick="finish()">Завершити тренування</button><button class="mini" style="margin:15px auto" onclick="resetDraft()">Відновити заняття за планом</button>`)}
function edit(el,g,j,f){let x=at(g,j),v=el.value.trim().replace(',','.');if(cur().done||v===''&&f=='r'||v!==''&&(!Number.isFinite(+v)||+v<0||+v>(f=='eff'?10:999)||f=='r'&&(!Number.isInteger(+v)||+v<1)||f=='eff'&&+v<1)){el.value=x[f];return}x[f]=el.value=v===''?'':num(+v);if(x.w==='')x.ok=false;save()}
function adjust(g,j,f,d){if(cur().done)return;let x=at(g,j);x[f]=Math.min(999,Math.max(f=='w'?0:1,num(+x[f]+d*(f=='r'?1:cur().groups[g].k<0?1:2.5))));save();draw()}
function mark(g,j){if(cur().done)return;let x=at(g,j);if(x.w==='')return alert('Вкажи вагу. Для власної ваги введи 0.');x.ok=!x.ok;save();draw()}
function extra(i,add){let a=cur().groups[i].sets;if(add)a.push({...a.at(-1),ok:false,eff:'',old:''});else if(a.length>1&&(!a.at(-1).ok||confirm('Видалити виконаний підхід?')))a.pop();save();draw()}
function refresh(){for(let [j,l] of Object.entries(db.logs))if(!l.done){let fresh=make(+j);l.groups.forEach((g,a)=>g.sets.forEach((x,b)=>{let y=fresh.groups.find(z=>z.name===g.name)?.sets[b];if(!x.ok&&y){if(x.w===x.target||x.w===''||x.old&&x.old.split('×')[0]==x.w)x.w=y.w;x.old=y.old;x.target=y.target}}))}save()}
function finish(){let l=cur(),a=l.groups.flatMap(g=>g.sets),x=a[0],n=a.filter(z=>z.ok).length;if(!n)return alert('Відміть хоча б один виконаний підхід.')
let bump=l.groups[0].k===l.k&&x.ok&&x.p>=80&&id<153&&x.eff&&x.eff<=x.rpe&&x.r>=+x.reps?Math.min(l.k==2?5:2.5,Math.max(0,Math.floor((x.w-x.target)/2.5)*2.5)):0
if(!confirm('Завершити? Виконано '+n+' із '+a.length+'. '+names[l.k]+' • зміна бази +'+bump+' кг. Невідмічені підходи не враховуються.'))return
l.done=true;l.bump=bump;refresh();week=Math.floor(next()/3);go(0)}
function reopen(){if(confirm('Повернути заняття до редагування й скасувати його надбавку до повторного завершення?')){cur().done=false;cur().bump=0;refresh();draw()}}
function blocks(){return '<h1>Блоки</h1><p>База на старті 140 / 115 / 180 кг. Показано базу на кінець кожного блоку з урахуванням виконаних занять.</p><details><summary>Як змінюються ваги?'+ic(3)+'</summary><section>Вага = база × відсоток з програми, округлення до 2,5 кг. За кожні додаткові 2,5 кг у першому підході від 80% з виконаними повторами в межах RPE база зростає на 2,5 кг. Ліміт за заняття 2,5 кг, для сумо 5 кг. На фінальних тестах надбавок немає.<p>Ручна поправка діє від початку блоку й на наступні блоки. Завершені заняття зберігаються. Для допоміжних вправ переноситься остання виконана вага відповідного підходу.</p></section></details>'+phases.map((p,j)=>{let a=base(j*12+12,true),l=logs().filter(([i])=>bl(i)==j);return `<section><small>Тижні ${4*j+1}–${4*j+4} · ${l.length}/12</small><h2 style="margin:8px 0">${j+1}. ${p}</h2><div class=cols>${names.map((n,k)=>`<div><small>${n}</small><h3>${a[k]} кг</h3><small class=cyan>Авто +${l.reduce((s,[i,x])=>s+(x.k==k?x.bump:0),0)}</small></div>`).join('')}</div><small>Ручна поправка, кг (±)</small><div class=cols>${names.map((n,k)=>`<input aria-label="${n}" value="${db.delta[j]?.[k]||0}" onchange="changeBase(${j},${k},this.value)">`).join('')}</div></section>`}).join('')}
function changeBase(j,k,v){let x=+v.replace(',','.');if(Number.isFinite(x)&&Math.abs(x)<=100){db.delta[j]??=[0,0,0];db.delta[j][k]=x;refresh()}draw()}
let cw=-1
function control(){if(cw<0)cw=next()<0?51:Math.floor(next()/3);let a=db.ctrl[cw]||{},l=logs(),h=Array.from({length:52},(_,j)=>{let d=l.filter(([i])=>Math.floor(i/3)==j);return d.length?`<div class=history><span>Тиждень ${j+1}</span>${names.map((n,k)=>{let g=d.find(([i,x])=>x.k==k)?.[1].groups.find(z=>z.k===k),x=g?.sets.filter(s=>s.ok).sort((a,b)=>b.w-a.w)[0];return '<span>'+(x?x.w+'×'+x.r:'—')+'</span>'}).join('')}</div>`:''})
return `<div class=row><h1>Контроль</h1><button class=mini onclick="go(3)">Мої дані</button></div><section><div class=row><button onclick="cw=Math.max(0,cw-1);draw()">${ic(6)}</button><b>Тиждень ${cw+1}</b><button onclick="cw=Math.min(51,cw+1);draw()">${ic(4)}</button></div><div class=cols>${['Маса, кг','Талія, см','Сон, год','День А, хв','День Б, хв','День В, хв'].map((s,i)=>`<label>${s}<input inputmode=decimal value="${esc(a[i])}" oninput="record(${i},this.value)"></label>`).join('')}</div><textarea placeholder="Зап’ястя, самопочуття й техніка" oninput="record(6,this.value)">${esc(a[6])}</textarea></section><h2>Найважчі підходи</h2><small>Вага × повтори у головній вправі дня</small><section><div class="history cyan"><span>Період</span><span>Присід</span><span>Жим</span><span>Сумо</span></div>${h.reverse().join('')||'<p>Заверши перше заняття, щоб побачити результат.</p>'}</section>`}
function record(i,v){db.ctrl[cw]??={};db.ctrl[cw][i]=v;save()}
function settings(){return '<h1>Мої дані</h1><section><h3>Збережено на пристрої</h3><p>Завершено '+logs().length+' з 156 занять. Дані залишаються в цьому браузері. Збережи копію перед очищенням історії або зміною пристрою.</p><button class=primary onclick="exportJournal()">Експортувати JSON</button><button style="width:100%;margin-top:12px" onclick="$(\'file\').click()">Імпортувати копію</button><p>Імпорт замінить поточний журнал. Перенеси файл через AirDrop або хмарне сховище на інший пристрій.</p></section>'}
function exportJournal(){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(db)],{type:'application/json'}));a.download='forma-'+Date.now()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),20000)}
$('file').onchange=async e=>{let f=e.target.files[0];if(!f)return;e.target.value=''
try{let d=JSON.parse(await f.text()),check=x=>{if(!x)throw Error()},valid=x=>typeof x==='number'&&x>=0&&x<=999
check(d.v===1&&d.logs&&d.ctrl&&d.delta)
for(let [i,l] of Object.entries(d.logs)){check(/^\d+$/.test(i)&&plan[i]&&l.k===plan[i][0][1]&&typeof l.done==='boolean'&&[0,2.5,5].includes(l.bump)&&Array.isArray(l.groups))
for(let g of l.groups){check(Array.isArray(g.sets)&&g.sets.length>0&&typeof g.name==='string');for(let x of g.sets)check(typeof x.reps==='string'&&(valid(x.w)||x.w==='')&&valid(x.r)&&valid(x.rpe)&&(valid(x.eff)||x.eff==='')&&(valid(x.target)||x.target==='')&&/^[0-9–]+$/.test(x.reps)&&typeof x.ok==='boolean')}}
for(let a of Object.values(d.delta))check(a.length===3&&a.every(x=>Number.isFinite(x)&&Math.abs(x)<=100))
if(confirm('У копії завершено занять: '+Object.values(d.logs).filter(l=>l.done).length+'. Замінити поточні дані?')){localStorage.setItem(key,JSON.stringify(d));location.reload()}}catch{alert('Не вдалося прочитати копію Forma. Перевір файл і вільне місце.')}}
draw()
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').then(()=>navigator.serviceWorker.ready).then(()=>document.getElementById('offline').textContent='✓ Готово до роботи офлайн').catch(()=>document.getElementById('offline').textContent='Офлайн-режим недоступний');else document.getElementById('offline').textContent='Потрібне підключення';
