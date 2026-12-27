import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {preview} from 'vite';
import {specialties, practices} from '../src/nerd/data/specialties.mjs';
import {solutions} from '../src/nerd/data/solutions.mjs';
import {decisions,scope} from '../src/nerd/data/serviceScope.mjs';

const server=await preview({preview:{port:0,host:'127.0.0.1',open:false}});
const base='http://127.0.0.1:'+server.httpServer.address().port;
const browser=await chromium.launch();
const problems=[];
try {
  assert.deepEqual(Object.keys(scope).sort(),solutions.map(s=>s.slug).sort());
  assert.deepEqual(Object.keys(decisions).sort(),Object.keys(scope).sort());
  const paths=[...Object.keys(specialties).map(key=>'/services/'+key+'/'),...solutions.map(s=>s.path),
    ...Object.keys(practices).map(id=>'/services/practice/'+id+'/')];
  const titles=new Set(), descriptions=new Set();
  await Promise.all([375,1440].map(async width=>{
    const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
    page.setDefaultTimeout(7500);
    page.on('pageerror',err=>problems.push([page.url(),err.message]));
    await page.route('**/*',r=>new URL(r.request().url()).origin===base?r.continue():r.abort());
    async function visit(path){
      await page.goto(base+path,{waitUntil:'domcontentloaded'});
      await page.locator('h1').first().waitFor();
      await page.evaluate(()=>document.fonts.ready);
      assert.equal(await page.locator('h1').count(),1,path);
      if(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1))problems.push([path,width,'overflow']);
    }
    await visit('/');
    assert.equal(await page.locator('html').getAttribute('data-theme'),'light');
    for(const [theme,bg,price] of [['dark','rgb(24, 24, 24)','rgb(16, 17, 17)'],['dusk','rgb(42, 31, 74)','rgb(32, 23, 55)'],['light','rgb(232, 236, 255)','rgb(11, 19, 64)']]){
      await page.locator('.ndx-theme-toggle').click();
      await page.locator('html[data-theme='+theme+']').waitFor();
      await visit('/');
      for(const path of ['/','/services/','/services/erp/','/ar/services/erp/','/fa/','/services/ai-development/']){
        if(path!=='/')await visit(path);
        assert.equal(await page.locator('html').getAttribute('data-theme'),theme);
        assert.equal(await page.locator('.v-paper').first().evaluate(n=>getComputedStyle(n).backgroundColor),bg,path);
        assert.equal(await page.locator('.v-pricing').evaluate(n=>getComputedStyle(n).backgroundColor),price,path);
      }
    }
    for(const path of paths){
      await visit(path);
      const result=await page.evaluate(()=>({
        title:document.title, desc:document.querySelector('meta[name=description]')?.content,
        canonical:document.querySelector('link[rel=canonical]')?.href,
        h:document.querySelector('h1')?.innerText,
        quotes:document.querySelectorAll('a[href*="/contact/?service="]').length,
        price:!!document.querySelector('#pricing'), test:!!document.querySelector('.guide-trial'),
        hasSchema:[...document.querySelectorAll('script[type="application/ld+json"]')].some(s=>JSON.parse(s.textContent)['@type']==='Service')
      }));
      if(!result.title||!result.desc||!result.h||result.canonical!=='https://balochdev.com'+path)problems.push([path,'metadata',result]);
      if(!path.includes('/practice/')&&(!result.quotes||!result.price||!result.hasSchema))problems.push([path,'incomplete',result]);
      if(Object.hasOwn(specialties,path.split('/')[2])&&!result.test)problems.push([path,'no proposed test']);
      titles.add(result.title);descriptions.add(result.desc);
    }
    await visit('/services/ai-development/');
    await page.locator('.task-picker button').nth(1).click();
    assert.equal(await page.locator('.task-picker h3').innerText(),'Find the current policy');
    await page.locator('.guide header .v-button').click();
    await page.locator('.reach-choice strong').waitFor();
    assert.equal(await page.locator('.reach-choice strong').innerText(),'Custom AI development');
    console.log('Checked',paths.length,'routes, theme persistence and quote selection at',width);
  }));
  assert.deepEqual(problems,[]);
  assert.equal(titles.size,paths.length);
  assert.equal(descriptions.size,paths.length);
} finally {
  await browser.close();
  server.httpServer.close();
}
