import ThemeToggle from './ThemeToggle';
import ErpExample from './ErpExample';
import './serviceScope.css';
import { TbWorld, TbChevronDown, TbMenu2, TbX } from 'react-icons/tb';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { apiUrl } from '../../lib/api';
import { WHATSAPP_CHAT_URL } from '../lib/socialLinks';
import projects from '../data/projects';
import { regionalServices, regionalSlug, localRoutes } from '../data/regionalServices.mjs';
import BrandLogo from './BrandLogo';
import Seo from '../seo/Seo';
import { readLeadFiles, filePayload } from './LeadAttachments';

const localized={
 fa:{
  title:'طراحی سایت، اپلیکیشن و نرم‌افزار سازمانی | بلوچ‌دِو',heading:'نرم‌افزار برای کسب‌وکار شما',
  intro:'بلوچ‌دِو یک استودیوی توسعه نرم‌افزار در بلوچستان است. برای مشتریان در ایران و سراسر جهان وب‌سایت، اپلیکیشن موبایل و دسکتاپ و سامانه‌های مدیریت کسب‌وکار می‌سازیم.',
  region:'از چابهار تا دیگر شهرهای ایران، برای پروژه‌های فارسی و چندزبانه مسیر سفارش، گزارش‌ها و دسترسی کارکنان را با شما طراحی می‌کنیم.',
  what:'خدمات ما',work:'نمونه‌کارها',price:'هزینه اولیه پروژه',contact:'درخواست مشاوره',submit:'ارسال درخواست',
  names:['وب‌سایت','اپلیکیشن کسب‌وکار','پلتفرم اختصاصی'],
  services:['سایت شرکتی، فروشگاه اینترنتی و مدیریت محتوا','اپلیکیشن موبایل، نرم‌افزار دسکتاپ و خدمات اشتراکی','برنامه‌ریزی منابع سازمان، مدیریت مشتریان، انبار و منابع انسانی','سامانه مدرسه، کلینیک، رستوران و صندوق فروش','هوش مصنوعی، جست‌وجو و خودکارسازی فرایندها'],
  cost:'مبالغ به دلار آمریکا و برای مرحله نخست پروژه هستند. هزینه اجرای کامل سامانه‌های بزرگ ممکن است به ۲۵٬۰۰۰ دلار یا بیشتر برسد. پس از بررسی نیازهای شما پیشنهاد کتبی می‌فرستیم. در این مرحله پرداختی انجام نمی‌شود.',
  labels:['نام','ایمیل','تلفن (اختیاری)','توضیح پروژه','واتساپ','جامعه تلگرام','شماره پیگیری','کپی','دانلود','نام کاربری تلگرام (اختیاری)'],
  privacy:'پیام و فایل شما از طریق ایمیل و تلگرام خصوصی به تیم ما می‌رسد. اطلاعات حساس نفرستید. حداکثر سه فایل با مجموع ۳ مگابایت.',
  error:'ارسال انجام نشد. اطلاعات را بررسی کنید یا از واتساپ پیام بدهید.',sent:'درخواست شما ثبت شد. شماره را نگه دارید.',more:'همه خدمات به انگلیسی',story:'روز اعلام نتایج در مدرسه هوشاب',copied:'کپی شد',
 },
 ar:{
  title:'تصميم مواقع وتطوير تطبيقات وأنظمة أعمال | بلوش ديف',heading:'برمجيات تناسب طبيعة عملك',
  intro:'بلوش ديف استوديو لتطوير البرمجيات في بلوشستان. نبني مواقع وتطبيقات للهاتف والحاسوب وأنظمة لإدارة الأعمال لعملاء حول العالم.',
  region:'نخدم فرق العمل في دبي بالإمارات ومسقط في عُمان والدوحة في قطر. نصمم تجربة عربية وإنجليزية من أول طلب للعميل حتى تقارير الفروع.',
  what:'خدماتنا',work:'من أعمالنا',price:'الأسعار المبدئية',contact:'اطلب عرض سعر',submit:'أرسل الطلب',
  names:['موقع إلكتروني','تطبيق للأعمال','منصة مخصصة'],
  services:['المواقع والمتاجر الإلكترونية وإدارة المحتوى','تطبيقات الهاتف والحاسوب ومنصات الاشتراكات','تخطيط موارد المؤسسات وإدارة العملاء والمخزون والموظفين','إدارة المدارس والعيادات والمطاعم ونقاط البيع','الذكاء الاصطناعي والبحث وأتمتة الإجراءات'],
  cost:'الأسعار بالدولار الأمريكي وتشمل المرحلة الأولى من المشروع. قد تبلغ تكلفة تنفيذ الأنظمة الكبيرة بالكامل ٢٥٬٠٠٠ دولار أو أكثر. نرسل عرضاً مكتوباً بعد مراجعة متطلباتك. لا يلزم الدفع الآن.',
  labels:['الاسم','البريد الإلكتروني','الهاتف (اختياري)','وصف المشروع','واتساب','مجتمع تيليجرام','رقم الطلب','نسخ','تنزيل','اسم تيليجرام (اختياري)'],
  privacy:'تصل رسالتك وملفاتك إلى فريقنا عبر البريد الإلكتروني ومحادثة تيليجرام خاصة. تجنب البيانات الحساسة. حتى ثلاثة ملفات بمجموع ٣ ميغابايت.',
  error:'تعذر الإرسال. راجع البيانات أو تواصل معنا عبر واتساب.',sent:'استلمنا طلبك. احتفظ برقم الطلب للمتابعة.',more:'جميع الخدمات بالإنجليزية',story:'يوم النتائج في مدرسة هوشاب',copied:'تم النسخ',
 }
};
const routes={en:'/',ar:'/ar/',fa:'/fa/'};
export function Languages({lang='en'}){
  const destinations=localRoutes(regionalSlug(useLocation().pathname));
  return <label className="v-switch"><TbWorld aria-hidden/><select className="v-language" value={lang} aria-label="Language · اللغة · زبان" onChange={e=>{
    const code=e.target.value;
    try{localStorage.setItem('bd-language',code)}catch{}
    location.assign(destinations[code]);
  }}><option value="en">EN</option><option value="ar">العربية</option><option value="fa">فارسی</option></select><TbChevronDown aria-hidden/></label>;
}
function RegionalHeader({lang}){
  const [open, setOpen] = useState(false);
  const trigger = useRef(null);
  const fa = lang === 'fa';
  const t = localized[lang];
  const home = routes[lang];
  return <header className="v-wrap regional-head" onKeyDown={e=>{
    if(e.key==='Escape' && open){setOpen(false);trigger.current?.focus()}
  }}>
    <BrandLogo variant="header" home={home}/>
    <div className="regional-controls">
      <Languages lang={lang}/>
      <button ref={trigger} className="ndx-menu-toggle" type="button" aria-controls="regional-links"
        aria-expanded={open} aria-label={fa?(open?'بستن منو':'باز کردن منو'):(open?'إغلاق القائمة':'فتح القائمة')}
        onClick={()=>setOpen(!open)}>{open?<TbX/>:<TbMenu2/>}</button>
    </div>
    <nav id="regional-links" className={open?'is-open':''} aria-label={fa?'منوی اصلی':'القائمة الرئيسية'} onClick={()=>setOpen(false)}>
      <a href={home}>{fa?'خانه':'الرئيسية'}</a>
      <a href={home+'#regional-services'}>{t.what}</a>
      <a href="#pricing">{fa?'تعرفه‌ها':'الأسعار'}</a>
      <a href="/portfolio/" hrefLang="en">{t.work} <bdi>(EN)</bdi></a>
      <a href="#request">{fa?'تماس با ما':'تواصل معنا'}</a>
    </nav>
  </header>;
}
export function LanguageHead({lang='en'}){
  useLayoutEffect(()=>{
    document.documentElement.lang=lang;
    document.documentElement.dir=lang==='en'?'ltr':'rtl';
    return ()=>{document.documentElement.lang='en';document.documentElement.dir='ltr'};
  },[lang]);
  if(regionalSlug(useLocation().pathname))return null;
  return <Helmet>{[...Object.entries(routes),['x-default','/']].map(([key,path])=>
    <link key={key} rel="alternate" hrefLang={key} href={'https://balochdev.com'+path}/>)}</Helmet>;
}
export function LanguageHint(){
  const {pathname}=useLocation();
  useEffect(()=>{
    if(pathname!=='/'||location.hash||location.search)return;
    const controller=new AbortController();
    (async()=>{
      let choice;
      try{choice=localStorage.getItem('bd-language')}catch{}
      if(!choice){
        try{
          const r=await fetch('/language-hint',{signal:controller.signal});
          choice=r.ok && r.headers.get('content-type')?.includes('application/json') ? (await r.json()).language : null;
        }catch{}
        choice ||= navigator.language.split('-')[0];
      }
      if(!controller.signal.aborted && ['fa','ar'].includes(choice) && location.pathname==='/') location.replace(routes[choice]);
    })();
    return ()=>controller.abort();
  },[pathname]);
  return null;
}
export function Regional({lang}){
  const t=localized[lang],l=t.labels;
  const slug=regionalSlug(useLocation().pathname);
  const item=regionalServices[slug];
  const [heading,intro,flow,cost]=item?.[lang]??[t.heading,t.intro];
  const path=localRoutes(slug)[lang];
  const work=item?item.project:'gbhsh';
  const example=work==='gbhsh'?{title:t.story,cover:'/portfolio/gbhsh/cover.png',url:'/portfolio/gbhsh/'}:projects.find(p=>p.slug===work);
  const copy=lang==='fa'?{workflow:'این سامانه چگونه کار می‌کند؟',price:'چه چیزی روی هزینه اثر می‌گذارد؟',home:'صفحه اصلی',example:'نمونه‌کار به انگلیسی'}:{workflow:'كيف يعمل النظام؟',price:'ما الذي يحدد التكلفة؟',home:'الصفحة الرئيسية',example:'دراسة الحالة بالإنجليزية'};
  const prices=['$200','$1,400','$2,200'];
  const [ticket,setTicket]=useState(''),[busy,setBusy]=useState(false),[err,setErr]=useState(false),[plan,setPlan]=useState(''),[copied,setCopied]=useState(false);
  async function send(e){
    e.preventDefault();
    if(busy)return;
    setBusy(true);setErr(false);
    const fd=new FormData(e.currentTarget);
    try{
      const data={form_type:'contact',projectType:[lang,heading,plan].filter(Boolean).join(' · ')};
      for(const field of ['name','email','phone','telegram','message'])data[field]=fd.get(field);
      data.attachments=filePayload(await readLeadFiles(fd.getAll('attachments')));
      const r=await fetch(apiUrl('/api/forms/submit'),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
      const j=await r.json();
      if(!r.ok||!j.ticket)throw Error();
      setTicket(j.ticket);
    }catch{setErr(true)}finally{setBusy(false)}
  }
  return <main className="v15 v-rtl" lang={lang} dir="rtl">
    <Seo title={item?heading+' | BalochDev':t.title} description={intro} canonicalPath={path}
      jsonLd={item?{'@context':'https://schema.org','@type':'Service',name:heading,description:intro,url:'https://balochdev.com'+path,provider:{'@type':'Organization',name:'BalochDev',url:'https://balochdev.com/'}}:undefined}/><LanguageHead lang={lang}/>
    <RegionalHeader lang={lang}/><aside className="ndx-theme-float"><ThemeToggle lang={lang}/></aside>
    <header className="v-hero v-paper"><div className="v-wrap">{item&&<a href={routes[lang]} className="v-link">{copy.home}</a>}<h1>{heading}</h1><p>{intro}</p>
      <div className="v-links"><a className="v-button" href="#request">{t.contact}</a><a href="#pricing">{t.price}</a></div><div className="v-mist"/></div></header>
    {item?<section className="v-wrap v-chapter"><h2>{copy.workflow}</h2><p>{flow}</p></section>:<section className="v-wrap v-chapter"><div><h2>{t.what}</h2><p>{t.region}</p></div><div>{t.services.map(v=><p key={v}>{v}</p>)}<a className="v-link" href="/services/">{t.more}</a></div></section>}
    {slug==='erp'&&<ErpExample lang={lang}/>}
    {!item&&<RegionalLinks lang={lang}/>}
    <section id="pricing" className="v-pricing v-space"><div className="v-wrap"><h2>{t.price}</h2><div className="v-plans">
      {prices.map((price,i)=>item&&i!==item.plan?null:<div key={price}><h3>{t.names[i]}</h3><strong dir="ltr">{price}</strong><a href="#request" onClick={()=>setPlan(t.names[i]+' '+price)} className="v-button">{t.contact}</a></div>)}
    </div>{item&&<><h3>{copy.price}</h3><p>{cost}</p></>}<p>{t.cost}</p></div></section>
    {example&&<section className="v-wrap v-chapter"><div><h2>{t.work}</h2><p>{example.title} · {copy.example}</p></div><a href={example.url||'/projects/'+work+'/'}><img src={example.cover} width="1200" height="630" alt={example.title} loading="lazy"/></a></section>}
    <section id="request" className="v-wrap v-chapter"><div><h2>{t.contact}</h2><p>{plan||heading}</p><div className="v-links"><a href={WHATSAPP_CHAT_URL}>{l[4]}</a><a href="https://t.me/balochdev">{l[5]}</a></div></div>
      {ticket?<div role="status"><p>{t.sent}</p><h3>{l[6]} <bdi>{ticket}</bdi></h3><div className="v-links">
        <button className="v-link" onClick={()=>navigator.clipboard.writeText(ticket).then(()=>setCopied(true)).catch(()=>window.prompt(l[6],ticket))}>{copied?t.copied:l[7]}</button>
        <a download={ticket+'.txt'} href={'data:text/plain;charset=utf-8,'+encodeURIComponent('BalochDev · '+ticket+'\n'+t.sent)}>{l[8]}</a></div></div>
        :<form onSubmit={send}>{['name','email','phone','telegram'].map((key,i)=><label key={key}>{l[i===3?9:i]}<input name={key} type={['text','email','tel','text'][i]} dir="auto" required={i<2} pattern={i===3?'@?[a-zA-Z][a-zA-Z0-9_]{3,31}':undefined}/></label>)}
          <label>{l[3]}<textarea name="message" rows={4} required/></label><label>{t.privacy}<input type="file" name="attachments" multiple accept=".txt,.png,.jpg,.jpeg,.pdf,.webp,.md,.csv"/></label>
          {err&&<p role="alert">{t.error}</p>}<button disabled={busy} className="v-button">{busy?'…':t.submit}</button></form>}
    </section>{item&&<RegionalLinks lang={lang} slug={slug}/>}<div className="v-mist v-footer-mist"/></main>;
}

function RegionalLinks({lang,slug}){
  return <section id="regional-services" className="v-wrap v-related"><h2>{lang==='fa'?'خدمات نرم‌افزاری':'خدمات تطوير البرمجيات'}</h2>
    <div>{Object.entries(regionalServices).filter(([id])=>id!==slug).map(([id,row])=>
      <a key={id} href={localRoutes(id)[lang]}>{row[lang][0]} ←</a>)}</div></section>;
}
