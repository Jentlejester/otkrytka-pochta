const family={
  "year": "2027",
  "from": "Ғайса құда и Анар құдағи",
  "photo": "family.webp",
  "gifts": [
    ["Олеке құда", "Олеке құда, крепкого здоровья вам! Пусть за вашим столом всегда будет многолюдно, а у вас найдётся ещё одна история, от которой мы все будем смеяться до слёз."],
    ["Лариса құдағи", "Лариса құдағи, пусть почаще случается так, что чай для вас уже заварили, любимые сладости поставили на стол и позвали просто посидеть вместе. Пусть вас берегут и балуют!"],
    ["Светлана", "Светлана, пусть в этом году найдётся время для того, что вы давно откладывали со словами «когда-нибудь потом». И пусть рядом окажется тот, кто скажет «Давайте вместе!»"],
    ["Дарья", "Дарья, пусть в новом году будет много поводов улыбаться по дороге домой. Желаем вам добрых встреч, приятных сюрпризов и новостей, которыми не терпится поделиться с близкими!"]
  ],
  "letter": [
    "Дорогие Олеке құда и Лариса құдағи, Светлана и Дарья!",
    "Как хорошо, что наши семьи породнились! Теперь, когда мы говорим «наши», в этом слове есть и вы.",
    "Хочется, чтобы в новом году мы чаще звонили друг другу с простым вопросом «Вы дома? Мы к вам на чай!» И чтобы за этим чаем успевали и новости обсудить, и от души посмеяться, и уже у порога вспомнить ещё одну историю.",
    "Пусть все, кто дорог вашему сердцу, будут здоровы. Пусть Светлана и Дарья радуют вас своими успехами, а в вашем доме всегда будет тепло и спокойно.",
    "Обнимаем всю вашу семью. Жаңа жыл құтты болсын!"
  ]
}
;
(async function(){
const q=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s)),root=document.documentElement;
let config=family;
if(location.protocol!=='file:'){try{const res=await fetch('./config.json');if(res.ok)config={...family,...await res.json()}}catch{}}
let current=0,clear=false,lit=false,guests=new Set();
const scenes=all('.scene');
q('#size').onclick=function(){let b=root.classList.toggle('large');this.textContent=b?'А−':'А+';this.setAttribute('aria-pressed',b);this.setAttribute('aria-label',b?'Вернуть размер':'Увеличить шрифт')};
q('#motion').onclick=function(){let b=root.classList.toggle('still');this.setAttribute('aria-pressed',b);this.setAttribute('aria-label',b?'Продолжить анимацию':'Пауза')};
if(matchMedia('(prefers-reduced-motion: reduce)').matches)q('#motion').click()
function go(n){
 current=n;scenes.forEach((el,i)=>el.hidden=i!==n)
 all('.step').forEach((s,i)=>{s.classList.toggle('current',i===n);if(i===n)s.setAttribute('aria-current','step');else s.removeAttribute('aria-current')})
 q('#chapter-number').textContent='0'+(n+1)+' / 04';
 scenes[n].querySelector('h1,h2').focus({preventScroll:true});window.scrollTo(0,0)
}
all('[data-go]').forEach(el=>el.onclick=()=>go(Number(el.dataset.go)))
q('#brand').onclick=()=>go(0)
let timer=0;
const title=q('#last').innerHTML, wish=q('#wish').textContent;
function openPackage(){
 if(timer)return;
 q('#package').classList.add('unwrapped');
 timer=setTimeout(()=>{timer=0;if(current===0)go(1);q('#package').classList.remove('unwrapped')},root.classList.contains('still')?0:965)
}
q('#unwrap').onclick=q('#package').onclick=openPackage;
all('.present').forEach((b,i)=>{
 b.querySelector('span').textContent=config.gifts[i][0];
 b.onclick=()=>{
  all('.present').forEach(el=>{el.classList.remove('active');el.setAttribute('aria-pressed','false')})
  b.classList.add('opened','active');b.setAttribute('aria-pressed','true');
  q('#note h3').textContent=config.gifts[i][0];
  q('#note p').textContent=config.gifts[i][1];q('#note').hidden=false;
  q('#note').scrollIntoView({block:'nearest'})
 }
});
function dismiss(){q('#note').hidden=true;all('.present').forEach(b=>{b.classList.remove('active');b.setAttribute('aria-pressed','false')})}
q('#close').onclick=dismiss;
config.letter.forEach(line=>{let p=document.createElement('p');p.textContent=line;q('#greeting-text').appendChild(p)})
q('#signature').textContent='С теплом и любовью,\n'+config.from;
q('#paper-year').textContent=config.year;
if(config.photo){const pic=new Image();pic.id='familyphoto';pic.alt='Семейное фото';pic.onload=()=>q('#greeting-text').before(pic);pic.src=config.photo}
q('#launch').onclick=q('#nightview').onclick=()=>{
 q('#nightview').classList.add('lift');q('#last').innerHTML='Пусть <em>сбудется!</em>';
 q('#wish').textContent='Пусть в новом году огни наших домов почаще светят друг другу, а за одним столом всегда хватает места обеим семьям.';
 q('#launch').hidden=true;q('#reset').hidden=false;window.scrollTo(0,0)
}
q('#reset').onclick=()=>{
 q('#nightview').classList.remove('lift');q('#last').innerHTML=title;q('#wish').textContent=wish;
 q('#reset').hidden=true;q('#launch').hidden=false;dismiss();all('.present').forEach(b=>b.classList.remove('opened'));go(0)
}
go(0)
})();
