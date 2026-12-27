const screens={"campus":{"name":"The school homepage","group":"Families","src":"media/campus.png","width":1440,"height":4059,"style":""},"mobile":{"name":"Hoshab on a phone","group":"Families","src":"media/mobile.png","width":390,"height":850,"style":"tall mobile"},"portal":{"name":"Public result lookup","group":"Families","src":"media/portal.png","width":1440,"height":1697,"style":""},"check":{"name":"Year, class and roll","group":"Families","src":"media/check.png","width":390,"height":1722,"style":"tall mobile long"},"checked":{"name":"A released result","group":"Families","src":"media/checked.png","width":390,"height":2331,"style":"tall mobile long"},"login":{"name":"Staff sign-in","group":"Families","src":"media/login.png","width":1440,"height":1581,"style":""},"year":{"name":"Choosing a school year","group":"School office","src":"media/year.png","width":1370,"height":860,"style":""},"mobileyear":{"name":"Year selector on mobile","group":"School office","src":"media/mobileyear.png","width":375,"height":812,"style":"tall mobile"},"profile":{"name":"One student across years","group":"School office","src":"media/profile.png","width":1440,"height":900,"style":""},"place":{"name":"Class ranking and promotion","group":"School office","src":"media/place.png","width":375,"height":812,"style":"tall mobile"},"studio":{"name":"Certificate Studio","group":"School office","src":"media/studio.png","width":1370,"height":860,"style":""},"certphone":{"name":"Certificates on mobile","group":"School office","src":"media/certphone.png","width":375,"height":812,"style":"tall mobile"},"stats":{"name":"School Intelligence","group":"School office","src":"media/stats.png","width":1370,"height":860,"style":""},"subjects":{"name":"Subject breakdown","group":"School office","src":"media/subjects.png","width":1370,"height":860,"style":""},"statsphone":{"name":"School figures on mobile","group":"School office","src":"media/statsphone.png","width":375,"height":812,"style":"tall mobile"},"notice":{"name":"Notice board","group":"School office","src":"media/notice.png","width":1440,"height":900,"style":""},"announce":{"name":"Linking a school notice","group":"School office","src":"media/announce.png","width":1440,"height":900,"style":""},"book":{"name":"Annual report on mobile","group":"School office","src":"media/book.png","width":375,"height":812,"style":"tall mobile"},"setup":{"name":"Create an examination","group":"Exams","src":"media/setup.png","width":1440,"height":900,"style":""},"word":{"name":"Document review","group":"Exams","src":"media/word.png","width":1440,"height":900,"style":""},"review":{"name":"Matching a class list","group":"Exams","src":"media/review.png","width":1370,"height":860,"style":""},"marks":{"name":"Missing marks","group":"Exams","src":"media/marks.png","width":1350,"height":580,"style":""},"before":{"name":"Two conflicting labels","group":"Exams","src":"media/before.png","width":1370,"height":860,"style":""},"rules":{"name":"Choosing a class rule","group":"Exams","src":"media/rules.png","width":1370,"height":860,"style":""},"diff":{"name":"Reviewing the change","group":"Exams","src":"media/diff.png","width":1370,"height":860,"style":""},"after":{"name":"The revised class sheet","group":"Exams","src":"media/after.png","width":1370,"height":860,"style":""},"ready":{"name":"Preparing a release","group":"Exams","src":"media/ready.png","width":1440,"height":900,"style":""},"schedule":{"name":"Scheduled publication","group":"Exams","src":"media/schedule.png","width":1440,"height":900,"style":""},"correction":{"name":"Correcting an issued result","group":"Exams","src":"media/correction.png","width":1440,"height":900,"style":""},"compare":{"name":"Policy review on mobile","group":"Exams","src":"media/compare.png","width":375,"height":812,"style":"tall mobile"},"scores":{"name":"Statement of marks","group":"Print","src":"media/scores.png","width":1110,"height":1570,"style":"tall"},"register":{"name":"Class sheet with pass marks","group":"Print","src":"media/register.png","width":1550,"height":1096,"style":""},"bonafide":{"name":"Bona fide certificate","group":"Print","src":"media/bonafide.png","width":559,"height":790,"style":"tall"},"cert":{"name":"Academic achievement","group":"Print","src":"media/cert.png","width":559,"height":790,"style":"tall"},"leaving":{"name":"School leaving certificate","group":"Print","src":"media/leaving.png","width":520,"height":735,"style":"tall"},"report":{"name":"Annual school report","group":"Print","src":"media/report.png","width":1025,"height":1450,"style":"tall"}};
const duration = 36e3;
function paintSky(sky, elapsed) {
  const phase = elapsed * 2 / duration;
  const altitude = Math.sin(phase * Math.PI);
  const light = Math.min(1, Math.max(0, (altitude - 0.2) * 2.35));
  const dark = Math.min(1, Math.max(0, -altitude * 2.3));
  const arch = (t) => 64 - 34 * Math.sin(Math.PI * t) + "%";
  const sun = phase > 1.5 ? phase - 2 : phase;
  const moon = phase < 0.5 ? phase + 1 : phase - 1;
  const style = sky.style;
  style.setProperty("--daylight", light.toFixed(3));
  style.setProperty("--night", dark.toFixed(3));
  style.setProperty("--sun-x", 16 + 68 * sun + "%");
  style.setProperty("--sun-y", arch(sun));
  style.setProperty("--moon-x", 16 + 68 * moon + "%");
  style.setProperty("--moon-y", arch(moon));
}

const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const sky=$('.hoshab-day');
let running=false,frame;
function tick(t){
 if(!running||motion.matches){paintSky(sky,14500);sky.dataset.running='false';return}
 sky.dataset.running='true';
 paintSky(sky,(t+12200)%duration);
 frame=requestAnimationFrame(tick);
}
function animate(){cancelAnimationFrame(frame);tick(performance.now())}
new IntersectionObserver(([e])=>{running=e.isIntersecting;animate()}).observe(sky);
motion.addEventListener('change',animate);
window.addEventListener('beforeprint',()=>{cancelAnimationFrame(frame);paintSky(sky,14700)});
window.addEventListener('afterprint',animate);
const progress=()=>$('#progress').style.transform='scaleX('+Math.max(0,Math.min(1,scrollY/(document.documentElement.scrollHeight-innerHeight)))+')';
window.addEventListener('scroll',progress,{passive:true});window.addEventListener('resize',progress);progress();
const viewer=$('#viewer'),preview=$('#preview'),menu=$('#menu');
const keys=Object.keys(screens);
const makeShot=(el,key)=>{el.dataset.full=key;el.setAttribute('aria-label','Enlarge '+screens[key].name);const img=el.querySelector('img');img.alt=screens[key].name;img.width=screens[key].width;img.height=screens[key].height;if(img.getAttribute("src")!==screens[key].src)img.src=screens[key].src};
$$('.shot').forEach(el=>makeShot(el,el.dataset.full));
$('#chapters').innerHTML=$$('section[data-title]').map((s,i)=>'<a href="#'+s.id+'"><span>'+String(i).padStart(2,'0')+'</span>'+s.dataset.title+'</a>').join('');
$('#contents').onclick=()=>menu.showModal();
$('#chapters').onclick=()=>menu.close();
for(let d of [menu,viewer]){
 d.querySelector('[data-close]').onclick=()=>d.close();
 d.addEventListener('click',e=>{if(e.target!==d)return;let rect=d.getBoundingClientRect();if(e.clientX<rect.left||e.clientY<rect.top||e.clientX>rect.right||e.clientY>rect.bottom)d.close()});
}
function select(btn){for(let b of btn.parentElement.children)b.setAttribute('aria-pressed',b===btn)}
$$('.stepbuttons button').forEach(b=>b.onclick=()=>{
 select(b);
 makeShot($('#flow .shot'),b.dataset.image);
 if(!motion.matches)$('#flow').animate([{opacity:.55,translate:'0 8px'},{opacity:1,translate:'0 0'}],{duration:280});
});
const times=[
['One minute to go','Release at 9 a.m.','Still private','Try a time above to follow the release.'],
['The results are out','Results available','Open for lookup','Only released cards can be checked.'],
['One card on hold','Results available','Open for other pupils','The school has withheld one card for a check.']
];
$$('[data-time]').forEach(b=>b.onclick=()=>{select(b);['moment','news','access','clocknote'].forEach((id,i)=>$('#'+id).textContent=times[b.dataset.time][i])});
const featured=['campus','year','scores','review','rules','stats','profile','studio','report'];
let shown=featured;
const gallery=$('.gallery');
const track=$('.phones'),items=$$('.mobile-item'),jump=$$('.phone-steps button');
function focusScreen(i){
 const item=items[i];
 track.scrollTo({left:item.offsetLeft-(track.clientWidth-item.clientWidth)/2,behavior:motion.matches?'instant':'smooth'});
}
jump.forEach((button,i)=>button.onclick=()=>focusScreen(i));
track.addEventListener('scroll',()=>{
 const center=track.scrollLeft+track.clientWidth/2;
 const index=items.findIndex(e=>Math.abs(e.offsetLeft+e.clientWidth/2-center)<e.clientWidth/2+15);
 if(index>=0) select(jump[index])
},{passive:true});
function thumbnail(key){
 if(!screens[key].style.includes('mobile'))return '<img loading="lazy" class="'+screens[key].style+'" alt="">';
 return '<span class="miniPhone"><span><img loading="lazy" alt=""></span></span>'
}
function filter(group){
 shown=group==='Selected'?featured:keys.filter(key=>screens[key].group===group);
 gallery.innerHTML=shown.map(key=>'<button data-full="'+key+'"><span class="thumb">'+thumbnail(key)+'</span><b>'+screens[key].name+'<svg class="icon" aria-hidden="true"><use href="#up"/></svg></b></button>').join('');
 gallery.querySelectorAll('img').forEach((im,i)=>im.src=screens[shown[i]].src);
 progress()
}
for(const g of ['Selected',...new Set(Object.values(screens).map(x=>x.group))]){
 let b=document.createElement('button');b.textContent=g;b.setAttribute('aria-pressed',g==='Selected');b.onclick=()=>{select(b);filter(g)};$('.filters').append(b)
}
filter('Selected');
let sequence=[],cursor;
function zoom(enable){
 $('.inspect').classList.toggle('zoom',enable);$('#enlarge').textContent=enable?'Fit screen':'Zoom in';
 $('.inspect').scrollTo(0,0);
}
function show(i){
 cursor=(i+sequence.length)%sequence.length;
 const key=sequence[cursor],item=screens[key];
 $('#viewtitle').textContent=item.name+'  ·  '+(cursor+1)+' / '+sequence.length;
 preview.src=item.src;preview.alt=item.name;preview.className=key==="campus"?"campus":item.style;
 if(!viewer.open)viewer.showModal();
 zoom(false)
}
document.addEventListener('click',e=>{
 const btn=e.target.closest('[data-full]');if(!btn)return;
 const k=btn.dataset.full;
 sequence=gallery.contains(btn)?shown:btn.closest('.phones')?['mobile','check','checked']:keys;
 show(sequence.indexOf(k))
});
$('#prev').onclick=()=>show(cursor-1);
$('#next').onclick=()=>show(cursor+1);
$('#enlarge').onclick=preview.onclick=()=>zoom(!$('.inspect').classList.contains('zoom'));
viewer.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();show(cursor+(e.key==='ArrowLeft'?-1:1))}});

const cutoff={
 60:'Repeat. Exactly 20% falls on the cutoff. The school requires more than 20%.',
 61:'Promoted. One more mark clears the cutoff. We compare the original marks before rounding.',
 102:'Promoted. At 34% overall, a low Science mark doesn’t change the decision.'
};
function illustrate(button){
 select(button);
 const value=button.dataset.marks;
 $('.mini-case b').innerHTML=value+' <small>/ 300</small>';
 $('.mini-case span').textContent=cutoff[value];
 $$('.sheet tbody tr').forEach(row=>row.classList.toggle('matched',row.cells[2].textContent===value));
}
$$('[data-marks]').forEach(b=>b.onclick=()=>illustrate(b));
illustrate($('[data-marks="102"]'));

// All interactions stay local. The visitor chooses when to leave the page.
const ask=$('#project'),film=$('#reel'),task=$('#task');
const topics={
 files:'We enter the same information in more than one place.',
 handover:'We want our team to manage changes and approvals directly.',
 old:'We need to replace an older system while keeping our records intact.',
 general:'I’d like to discuss a project with BalochDev.'
};
let topic='general',draft='';
function compose(){
 draft='Hello BalochDev,\n\nI saw your work with the school in Hoshab. '+topics[topic]+(task.value.trim()?'\n\n'+task.value.trim():'')+'\n\nCould we talk about how you would approach this?';
 $('#write').href='mailto:team@balochdev.com?subject='+encodeURIComponent('Project enquiry · '+$('[data-need="'+topic+'"]').textContent+' · Hoshab')+'&body='+encodeURIComponent(draft.toWellFormed?.()??draft);
 $('#fallback').textContent='team@balochdev.com';
}
function choose(t){topic=t;select($('[data-need="'+t+'"]'));compose()}
$$('[data-need]').forEach(b=>b.onclick=()=>choose(b.dataset.need));
document.addEventListener('click',e=>{
 const a=e.target.closest('[data-brief]');
 if(!a)return;
 e.preventDefault();film.close();choose(a.dataset.brief);ask.showModal()
});
task.oninput=compose;
$('#copy').onclick=async()=>{
 try{await navigator.clipboard.writeText(draft);$('#fallback').textContent='Draft copied. Send it to team@balochdev.com.'}
 catch{const t=document.createElement('textarea');t.value=draft;t.readOnly=true;t.setAttribute('aria-label','Copy your email draft');$('#fallback').replaceChildren('Copy and send to team@balochdev.com',t);t.select()}
};
for(const d of [ask,film]){
 d.querySelector('.dismiss').onclick=()=>d.close();
 d.addEventListener('click',e=>{const r=d.getBoundingClientRect();if(e.target===d&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))d.close()});
}
// Six timed shots. The original artwork and actual working screens are used at each size.
const frames=[
 ['The brief','The school sets<br><em>the date.</em>','A new school year could still mean waiting for a developer to make results available.','.campus-art','Hoshab, District Kech'],
 ['Discovery','Two answers<br><em>for one child.</em>','A row could say both “Fail” and “Promoted”. The school’s Word file settled the question.','.sheet','The last column mattered.'],
 ['The decision','One mark<br><em>made the difference.</em>','Class 4 required more than 20% overall. We made that exact rule visible before staff confirmed it.',null,'The original marks stay intact.'],
 ['The archive','Eight results<br><em>needed a human.</em>','Of 334 records, eight shared a class and roll with another pupil. We kept them private for review.','.ledger','326 carried forward'],
 ['Release day','One class<br><em>at a time.</em>','Staff schedule a release. The notice and the result follow the same clock. Other classes stay private.','.clockpaper','A scheduled release · PKT'],
 ['The handover','A result<br><em>in their hands.</em>','Families enter three details. The school can run next year’s release itself.','.frame-checked','']
];
let scene=-1,ms=0,playing=false,stamp=0,af=0;
const still=$('#still'),caption=$('#script'),pause=$('#pause'),line=$('#timeline');
function drawFrame(i){
 scene=i;
 const [name,title,words,selector,note]=frames[i];
 film.dataset.scene=String(i);
 caption.innerHTML='<div class="micro">0'+(i+1)+' &nbsp; / &nbsp; '+name+'</div><h2>'+title+'</h2><p>'+words+'</p>'+(i===5?'<a data-brief="general" href="#close">Discuss your project ↗</a>':'');
 still.replaceChildren();
 if(selector){
  const picture=$(selector).cloneNode(true);
  picture.querySelectorAll('[id]').forEach(el=>el.removeAttribute('id'));
  picture.querySelectorAll('.hand,.clocktabs,.printonly,.web').forEach(el=>el.remove());
  picture.querySelectorAll('img').forEach(el=>el.loading='eager');
  picture.querySelectorAll('button').forEach(el=>{el.tabIndex=-1;el.removeAttribute('data-full')});
  if(i===3&&!motion.matches)picture.querySelectorAll('.ticks i').forEach((dot,n)=>{dot.style.animation='stick .19s '+(0.3+0.005*n)+'s backwards'});
  if(i===1)picture.querySelectorAll('tr').forEach((r,index)=>r.classList.toggle('matched',index===1));
  if(i===4){
   picture.querySelector('h3').textContent='09:00 · Results are out';
   const d=picture.querySelectorAll('dd');d[0].textContent='Results available';d[1].textContent='Open for lookup';
  }
  still.append(picture)
 }else still.innerHTML='<div class="decision"><div><b>60 <small>/ 300</small></b><span>20% &nbsp; · &nbsp; Repeat</span></div><div><b>61 <small>/ 300</small></b><span>20.33% &nbsp; · &nbsp; Promoted</span></div></div>';
 if(note)still.insertAdjacentHTML('beforeend','<span class="scrawl">'+note+'</span>');
 if(!motion.matches&&playing){
  for(const [el,delay] of [[still,0],[caption,80]])el.animate([{opacity:0,translate:'0 15px'},{opacity:1,translate:'0 0'}],{duration:410,delay,fill:'backwards',easing:'cubic-bezier(.2,.7,.15,1)'})
 }
}
function paint(){
 let index=Math.min(5,Math.floor(ms/6000));
 if(index!==scene)drawFrame(index);
 Array.from(line.children).forEach((b,i)=>{
  b.style.setProperty('--filled',Math.max(0,Math.min(100,(ms-i*6000)/60))+'%');
  b.setAttribute('aria-current',String(index===i))
 });
 $('#elapsed').textContent='0:'+String(Math.floor(ms/1000)).padStart(2,'0');
 film.toggleAttribute('data-paused',!playing&&ms<36000&&!motion.matches);
 pause.textContent=ms>=36000?'Replay':playing?'Pause':'Play';
}
function playFrame(now){
 ms=Math.min(36000,ms+Math.max(0,now-stamp));stamp=now;
 if(ms===36000)playing=false;
 paint();if(playing)af=requestAnimationFrame(playFrame);
}
function play(on){cancelAnimationFrame(af);playing=on;if(on&&ms===36000)ms=0;stamp=performance.now();paint();if(on)af=requestAnimationFrame(playFrame)}
frames.forEach(([name],i)=>{
 const b=document.createElement('button');b.title=name;b.setAttribute('aria-label','Scene '+(i+1)+' · '+name);
 b.onclick=()=>{ms=6000*i;play(playing)};line.append(b)
});
$('.playstory').onclick=()=>{ms=0;scene=-1;film.showModal();play(!motion.matches)};
pause.onclick=()=>play(!playing);
film.addEventListener('keydown',e=>{
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();line.children[Math.max(0,Math.min(5,scene+(e.key==='ArrowRight'?1:-1)))].click()}
});
film.onclose=()=>{cancelAnimationFrame(af);playing=false;still.replaceChildren();caption.replaceChildren()};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&film.open)play(false)});
if(!motion.matches&&'IntersectionObserver' in window){
 const once=new IntersectionObserver(entries=>entries.forEach(e=>{
  if(!e.isIntersecting)return;
  once.unobserve(e.target);
  e.target.animate([{opacity:.45,translate:'0 22px'},{opacity:1,translate:'0 0'}],{duration:620,easing:'cubic-bezier(.2,.7,.15,1)'});
  if(e.target.classList.contains('graph'))e.target.querySelectorAll('.line i').forEach(el=>el.animate([{scale:'0 1'},{scale:'1 1'}],{duration:910,easing:'ease-out'}));
  if(e.target.classList.contains('ledger')){
   e.target.querySelectorAll('.ticks i').forEach((t,i)=>t.animate([{opacity:0},{opacity:1}],{duration:130,delay:i*3.3,fill:'backwards'}))
  }
 }),{threshold:.12});
 $$('.opening,.sheetzone,.compare,.ledger,.deskstage,.print-table,.annualstage,.clock-grid,.graph,.conclusion').forEach(n=>once.observe(n))
}
