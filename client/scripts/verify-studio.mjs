/** Regression checks against the local production preview. Network isolated, no live enquiries. */
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {preview} from 'vite';
import {regionalServices, localRoutes} from '../src/nerd/data/regionalServices.mjs';
import fs from 'node:fs';
const server = await preview({preview:{port:0,host:'127.0.0.1',open:false}});
const base = 'http://127.0.0.1:'+server.httpServer.address().port;
const browser=await chromium.launch();
const problems=[];
try {
  for (const width of [375, 1440]) {
    const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
    page.setDefaultTimeout(7500);
    page.on('pageerror',err=>problems.push([width,page.url(),err.message]));
    await page.route('**/*',route=>{
      const url=new URL(route.request().url());
      if(url.pathname==='/api/forms/submit')return route.fulfill({json:{ok:true,ticket:'BD-0123456789AB'},headers:{'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'Content-Type'}});
      return url.origin===base?route.continue():route.abort();
    });
    async function check(path,selector='h1'){
      await page.goto(base+path,{waitUntil:'domcontentloaded'});
      await page.locator(selector).first().waitFor();
      await page.locator('[data-route-loading]').waitFor({state:'detached'});
      await page.evaluate(()=>document.fonts.ready);
      const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
      if(overflow>1)problems.push([width,path,overflow]);
      if(await page.locator('h1').count()!==1)problems.push([width,path,'heading']);
    }
    await check('/portfolio/','.v-feature');
    assert.equal(await page.locator('.v-story').count(),16);
    await page.getByRole('button',{name:'Our products',exact:true}).click();
    assert.equal(await page.locator('.v-story').count(),7);
    await page.getByRole('button',{name:'Client projects',exact:true}).click();
    assert.equal(await page.locator('.v-story').count(),9);
    await check('/services/', '.v-group');
    for (const selector of ['#services','.v-specialties','.v-examples']){
      const box=await page.locator(selector).boundingBox();
      assert.ok(box.x>=width*.045 && box.width<=width*.91,selector+' needs space on both sides at '+width);
    }
    assert.equal(await page.locator('.v-group a').count(),32);
    assert.equal(await page.locator('.v-specialties div>a').count(),17);
    assert.equal(await page.locator('.v-examples img').count(),3);
    const search=page.getByRole('searchbox',{name:'Search all services'});
    await search.fill('school');
    await page.locator('.v-group a[href="/services/school/"]').waitFor();
    await search.fill('CRM');
    await page.locator('.v-group a[href="/services/crm/"]').waitFor();
    await search.fill('');
    await search.fill('branding');
    await page.locator('.v-specialties a[href="/services/branding/"]').waitFor();
    await page.getByRole('button',{name:'Show all services'}).click();
    assert.equal(await page.locator('#directory a:visible').count(),53);
    await page.locator('.v-group a[href="/services/erp/"]').waitFor();
    await check('/','.v-hero');
    const viewer=page.locator('.book-frame');
    const frameBox=await viewer.boundingBox();
    assert.ok(Math.abs(frameBox.width/frameBox.height-1.6)<.01);
    await viewer.press('ArrowRight');
    await viewer.locator('img[src*="02.webp"]').waitFor();
    await page.locator('.book-picker').click();
    const contents=page.locator('.book-contents li button');
    assert.equal(await contents.count(),12);
    await contents.last().click();
    assert.ok(await page.locator('.book-step').last().isDisabled());
    await page.locator('.book-step').first().click();
    await viewer.locator('img[src*="11.webp"]').waitFor();
    assert.equal(await page.locator('.v-plans li').count(),15);
    assert.equal(await page.locator('.orbit-track i').count(),28);
    assert.equal(await page.locator('.studio-orbit button').isVisible(),false);
    assert.equal(await page.locator('.v-reviews nav a').count(),6);
    await page.locator('.v-hero a[href="#our-products"]').click();
    await page.locator('#our-products').waitFor();
    await check('/projects/kebriya/','.v-read');
    assert.equal(await page.locator('.story-strip a').count(),3);
    await page.locator('.v-read button').click();
    await page.locator('.ndx-lightbox img').waitFor();
    await page.keyboard.press('ArrowRight');
    await page.locator('.ndx-lightbox img[src*="02.webp"]').waitFor();
    await page.keyboard.press('Escape');
    await page.locator('.ndx-lightbox').waitFor({state:'detached'});
    for (const path of ['/','/services/','/services/school/','/pricing/','/ar/','/fa/','/brand/','/portfolio/gbhsh/',...JSON.parse(fs.readFileSync('.routes/all-routes.json')).urls.map(u=>new URL(u).pathname).filter(p=>p.startsWith('/projects/')).map(p=>p+'/')]){
      await check(path);
      if(path.startsWith('/projects/')){
        const valid=await page.locator('.v-center img').evaluate(img=>img.decode().then(()=>true).catch(()=>false));
        if(!valid)problems.push([path,'cover']);
      }
    }
    for (const slug of Object.keys(regionalServices)){
      const paths=localRoutes(slug);
      for(const [lang,path] of Object.entries(paths)){
        await check(path);
        assert.equal(await page.locator('link[hreflang]').count(),4,path);
        assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'),'https://balochdev.com'+path);
        for(const [target,route] of Object.entries(paths)){
          assert.equal(await page.locator('link[hreflang="'+target+'"]').getAttribute('href'),'https://balochdev.com'+route);
        }
        if(lang!=='en'){
          assert.equal(await page.locator('h1').textContent(),regionalServices[slug][lang][0]);
          assert.equal(await page.locator('html').getAttribute('dir'),'rtl');
          assert.equal(await page.locator('.v-related a').count(),9);
          const rtl=await page.locator('#request').boundingBox();
          assert.ok(Math.abs((rtl.x*2+rtl.width)-width)<3,'RTL content should be centered');
        }
      }
    }
    for (const [lang, path] of Object.entries(localRoutes('erp'))){
      await check(path,'#erp-stock');
      assert.equal(await page.locator('.erp-steps h3').count(),3);
      assert.equal(await page.locator('.erp-faq details').count(),3);
      const fmt = new Intl.NumberFormat(lang==='ar'?'ar-EG':lang).format;
      const stats = page.locator('.erp-demo dd');
      assert.deepEqual(await stats.allTextContents(),[120,85,35].map(fmt));
      await page.locator('#erp-stock').press('End');
      assert.deepEqual(await stats.allTextContents(),[120,120,0].map(fmt));
      await page.locator('#erp-stock').press('Home');
      assert.deepEqual(await stats.allTextContents(),[120,0,120].map(fmt));
      assert.ok((await page.locator('#pricing').innerText()).includes('$2,200'));
    }
    for (const language of ['fa','ar']){
      await check('/'+language+'/services/crm/', '.regional-head');
      const toggle=page.locator('.regional-controls button');
      if(width<1025){
        await toggle.click();
        await page.locator('#regional-links').waitFor();
        await page.keyboard.press('Escape');
        await page.locator('#regional-links').waitFor({state:'hidden'});
        await toggle.click();
      }
      assert.equal(await page.locator('#regional-links a:visible').count(),5);
      await page.locator('#regional-links a[href="#pricing"]').click();
      if(width<1025)assert.equal(await toggle.getAttribute('aria-expanded'),'false');
    }
    await check('/fa/services/crm/');
    await page.locator('.v-language').selectOption('ar');
    await page.waitForURL(base+'/ar/services/crm/');
    await page.locator('.v-language').selectOption('en');
    await page.waitForURL(base+'/services/crm/');
    console.log('Verified English, Persian and Arabic alternates and language selection at',width);
    for (const lang of ['fa','ar']){
      await check('/'+lang+'/','#request');
      assert.equal(await page.locator('html').getAttribute('dir'),'rtl');
      assert.equal(await page.locator('html').getAttribute('lang'),lang);
      await page.locator('#request input[name=name]').fill('Local regression test');
      await page.locator('#request input[name=email]').fill('preview@example.invalid');
      await page.locator('#request textarea').fill('Local form test');
      await page.locator('#request form button').click();
      await page.locator('#request bdi').waitFor();
      assert.equal(await page.locator('#request bdi').textContent(),'BD-0123456789AB');
    }
    await check('/services/school/','.v-example');
    assert.ok(await page.locator('.v-example').getAttribute('href')==='/portfolio/gbhsh/');
    await page.locator('header.v-paper a.v-button').click();
    await page.getByText('School management software',{exact:true}).first().waitFor();
    await check('/contact/?plan=1#contact-form','#contact-form');
    const form=page.locator('.reach-form');
    assert.equal(await form.locator(':is(input,textarea,select):visible').count(),3);
    const submission=page.waitForRequest(r=>r.method()==='POST'&&r.url().endsWith('/api/forms/submit'));
    if(width===375){
      await form.locator('summary').first().click();
      await form.locator('input[name=telegram]').fill('@preview_test');
      await form.locator('input[name=phone]').fill('+12025550123');
      await form.locator('select[name=timeline]').selectOption({index:2});
      await form.locator('summary').last().click();
      await form.locator('[name=attachments]').setInputFiles({name:'brief.txt',mimeType:'text/plain',buffer:Buffer.from('local mock')});
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    }
    await page.getByText('Business app from $1,400',{exact:false}).first().waitFor();
    await page.locator('#contact-form input[name=name]').fill('Local regression test');
    await page.locator('#contact-form input[name=email]').fill('preview@example.invalid');
    await page.locator('#contact-form textarea').fill('Verify enquiry with a local-only mock response.');
    await page.locator('#contact-form [type=submit]').click();
    await page.getByText('BD-0123456789AB',{exact:true}).waitFor();
    const payload=(await submission).postDataJSON();
    assert.equal(payload.projectType,'Business app from $1,400');
    assert.equal(payload.attachments.length,width===375?1:0);
    if(width===375){
      assert.equal(payload.telegram,'@preview_test');
      assert.equal(payload.timeline,'Within a month');
      assert.equal(payload.phone,'+12025550123');
    }
    await check('/proposal/', '.reach-form');
    assert.match(await page.locator('meta[name=robots]').getAttribute('content'), /noindex/);
    const brief=page.waitForRequest(r=>r.method()==='POST'&&r.url().endsWith('/api/forms/submit'));
    await form.locator('input[name=name]').fill('Local proposal');
    await form.locator('input[name=email]').fill('preview@example.invalid');
    await form.locator('textarea').fill('Review this test brief locally.');
    await form.locator('button[type=submit]').click();
    assert.equal((await brief).postDataJSON().form_type,'proposal');
    await page.locator('.v-ticket').waitFor();
    console.log('Checked portfolio, filters, keyboard lightbox, quote choice and main routes at',width);
    await page.close();
  }
  assert.deepEqual(problems,[]);
} finally {
  await browser.close();
  await server.close();
}
