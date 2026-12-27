// Read-only production check. Run manually after a Pages deployment.
import {chromium} from 'playwright';
import {writeFile} from 'node:fs/promises';
import {SITE_URL as origin} from '../src/nerd/seo/siteSeo.js';

const failures=[], links=new Map(), fragments=[], titles=new Map(), descriptions=new Map(), ids=new Map();
async function request(path, method='GET'){
  return fetch(new URL(path,origin),{method,redirect:'manual',signal:AbortSignal.timeout(20000)});
}
const xml=await (await request('/sitemap.xml')).text();
const paths=[...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>new URL(m[1]));
if(!paths.length || paths.some(u=>u.origin!==origin) || new Set(paths.map(u=>u.href)).size!==paths.length) throw Error('Invalid sitemap');
const robots=await (await request('/robots.txt')).text();
if(!robots.includes('Sitemap: '+origin+'/sitemap.xml')) failures.push(['robots','sitemap missing']);
const blocked=[...robots.matchAll(/^Disallow:\s*(\S+)/gm)].map(m=>m[1]);
const queue=paths.map(u=>u.pathname);
const browser=await chromium.launch();
const context=await browser.newContext({reducedMotion:'reduce'});
const cache=new Map();
await context.route('**/*',async r=>{
  const u=new URL(r.request().url()), type=r.request().resourceType();
  if(u.origin!==origin || r.request().method()!=='GET'||!['document','stylesheet','script'].includes(type))return r.abort();
  if(type==='document')return r.continue();
  if(!cache.has(u.href))cache.set(u.href,r.fetch({timeout:20000}));
  try{await r.fulfill({response:await cache.get(u.href)})}catch{await r.abort().catch(()=>{})}
});
function addLink(href,source){
  if(!href)return;
  try{
    const u=new URL(href,origin+source);
    if(['localhost','127.0.0.1'].includes(u.hostname))failures.push([source,'local',href]);
    if(u.origin!==origin || /^\/(admin|login|team|cdn-cgi)(\/|$)/.test(u.pathname))return;
    if(!links.has(u.pathname))links.set(u.pathname,source);
    if(u.hash.length>1) fragments.push([source,u.pathname,decodeURIComponent(u.hash.slice(1))]);
  }catch{failures.push([source,'invalid URL',href])}
}
async function worker(){
  const page=await context.newPage();
  let path;
  page.on('pageerror',err=>failures.push([path,err.message.slice(0,120)]));
  page.on('response',r=>{if(r.status()>=400)failures.push([path,r.status(),r.url()])});
  while((path=queue.shift())){
    try{
      if(blocked.some(prefix=>path.startsWith(prefix))) failures.push([path,'robots']);
      const response=await page.goto(origin+path,{waitUntil:'domcontentloaded',timeout:25000});
      const html=await response.text();
      if(response.status()!==200 || page.url()!==origin+path)failures.push([path,response.status(),page.url()]);
      const head=html.split('</head>')[0];
      if((html.match(/<h1\b/gi)||[]).length!==1 || (head.match(/<title\b/gi)||[]).length!==1 ||
          (head.match(/name="description"/gi)||[]).length!==1 || /name="robots"[^>]+noindex/i.test(head))failures.push([path,'source metadata']);
      if(path.startsWith('/projects/') || path==='/portfolio/gbhsh/'){
        const scripts=[...head.matchAll(/<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)];
        const graph=scripts.flatMap(m=>JSON.parse(m[1])['@graph']||[]);
        const work=graph.find(n=>n['@type']==='CreativeWork');
        if(!work?.image||!graph.some(n=>n['@type']==='BreadcrumbList')||!head.includes('property="og:image"')||
            !head.includes('name="twitter:card"'))failures.push([path,'project metadata']);
        addLink(work?.image,path);
      }
      for(const m of html.matchAll(/<(?:a|img|script|link|source)\b[^>]*?\s(?:href|src)="([^"]+)"/gi))addLink(m[1],path);
      await page.waitForTimeout(300);
      await page.locator('h1').first().waitFor({state:'attached',timeout:4000});
      const data=await page.evaluate(()=>({
        h:[...document.querySelectorAll('h1')].map(n=>n.innerText),
        title:document.title, desc:document.querySelector('meta[name=description]')?.content,
        canonical:document.querySelector('link[rel=canonical]')?.href,
        links:[...document.querySelectorAll('a[href],img[src]')].map(n=>n.href||n.src),
        ids:[...document.querySelectorAll('[id]')].map(n=>n.id)
      }));
      for(const href of data.links)addLink(href,path);
      ids.set(path,new Set(data.ids));
      if(data.h.length!==1||!data.h[0]||/not found|^404/i.test(data.h[0])||data.canonical!==origin+path||new URL(page.url()).pathname!==path)failures.push([path,'render',data.h,data.canonical]);
      for(const [key,map] of [['title',titles],['desc',descriptions]]){
        if(!data[key]||map.has(data[key]))failures.push([path,key,map.get(data[key])]);
        map.set(data[key],path);
      }
    }catch(e){failures.push([path,e.message.slice(0,140)])}
  }
  await page.close();
}
try{await Promise.all(Array.from({length:4},worker))}finally{await browser.close()}
const missingAnchors=new Map();
for(const [from,path,id] of fragments)if(ids.has(path)&&!ids.get(path).has(id))missingAnchors.set(path+'#'+id,from);
const targets=[...links.keys()].filter(p=>!ids.has(p));
const extras=targets.filter(p=>!p.includes('.'));
const redirects=[];
await Promise.all(Array.from({length:4},async()=>{
  while(targets.length){
    const p=targets.shift();
    try{
      const r=await request(p,'HEAD');
      if(r.status>=400)failures.push([p,r.status,links.get(p)]);
      else if(r.status>=300)redirects.push([p,r.status,r.headers.get('location'),links.get(p)]);
    }catch(e){failures.push([p,e.message])}
  }
}));
for(const p of ['/missing-balochdev-check-85432/','/services/missing-balochdev-check-85432/','/projects/missing-balochdev-check-85432/']){
  const r=await request(p);if(r.status!==404)failures.push([p,'expected 404',r.status]);
}
const report={pages:paths.length,rendered:ids.size,links:links.size,extras,failures,redirects,missingAnchors:Object.fromEntries(missingAnchors)};
if(process.argv[2])await writeFile(process.argv[2],JSON.stringify(report,null,2));
console.log(JSON.stringify(report).slice(0,1600));
if(failures.length||missingAnchors.size||redirects.length)process.exitCode=1;
