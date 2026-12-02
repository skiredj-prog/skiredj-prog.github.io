import assert from 'node:assert/strict';
import { chromium } from 'playwright';

// Test the built local preview, not the older public site deployed from main.
// A sample uses the exact report renderer and never becomes a visitor's answers.
const browser=await chromium.launch({headless:true});
try{
  for(const locale of ['fr','en']){
    const path=locale==='fr'?'/parcours-ia/':'/en/ai-readiness/';
    for(const width of [390,1280]){
      const page=await browser.newPage({viewport:{width,height:844},acceptDownloads:true,reducedMotion:'reduce'});
      const errors=[];
      page.on('pageerror',e=>errors.push(e.message));
      await page.goto('http://127.0.0.1:4173'+path,{waitUntil:'networkidle'});
      assert(await page.locator('#pa-sample-link').isVisible(),locale+'/'+width+': sample link missing from intro');
      await page.locator('#pa-sample-link').click();
      assert.equal(new URL(page.url()).searchParams.get('example'),'1',locale+'/'+width+': sample deep-link missing');
      assert(await page.locator('#pa-report').isVisible(),locale+'/'+width+': full sample result not displayed');
      assert(await page.locator('#pa-example-banner').isVisible(),locale+'/'+width+': fictional disclaimer missing');
      assert(await page.locator('#pa-example-begin').isVisible(),locale+'/'+width+': start-own-quiz CTA missing');
      assert.equal(await page.locator('#pa-priorities li').count(),3,locale+'/'+width+': sample should show three priorities');
      assert.equal(await page.locator('#pa-dimensions .pa-dimension').count(),6,locale+'/'+width+': sample should show six dimensions');
      assert(await page.locator('.pa-report-details').evaluate(el=>el.open),locale+'/'+width+': sample detail should be open');
      assert(!(await page.locator('#pa-offer-actions').isVisible()),locale+'/'+width+': sample must not expose an email draft with invented answers');
      assert.equal(await page.locator('#pa-talk').getAttribute('href'),null,locale+'/'+width+': sample mailto should be inert');

      const [download]=await Promise.all([page.waitForEvent('download'),page.locator('#pa-download').click()]);
      assert(download.suggestedFilename().includes('EXEMPLE'),locale+'/'+width+': sample download filename must say example');
      const fs=await import('node:fs/promises');
      const text=await fs.readFile(await download.path(),'utf8');
      assert(text.includes(locale==='fr'?'EXEMPLE FICTIF':'FICTIONAL SAMPLE'),locale+'/'+width+': downloaded result needs fiction label');
      assert(!text.includes('Certifié par TENIR Labs'),locale+'/'+width+': invented certification');

      const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);
      assert(overflow<=2,locale+'/'+width+': horizontal overflow '+overflow);
      await page.locator('#pa-example-begin').click();
      assert(await page.locator('#pa-question').isVisible(),locale+'/'+width+': cannot start real assessment after sample');
      assert(!(await page.locator('#pa-report').isVisible()),locale+'/'+width+': sample still shown after resetting');
      assert(!(new URL(page.url()).searchParams.has('example')),locale+'/'+width+': example link not cleared');
      assert(await page.locator('#pa-question-example').isVisible(),locale+'/'+width+': question-one sample link missing');
      assert.equal(await page.locator('#pa-options input:checked').count(),0,locale+'/'+width+': fictional input persisted into real quiz');
      for(let q=0;q<10;q++){
        await page.locator('#pa-options input[type=radio]').first().check();
        if(q===0)assert(!(await page.locator('#pa-question-example').isVisible()),locale+'/'+width+': sample link should disappear once answering begins');
        await page.locator('#pa-next').click();
      }
      assert(await page.locator('#pa-report').isVisible(),locale+'/'+width+': personal report not produced');
      assert(!(await page.locator('#pa-example-banner').isVisible()),locale+'/'+width+': fictional warning leaked into real report');
      assert(await page.locator('#pa-offer-actions').isVisible(),locale+'/'+width+': personal report should offer normal next steps');
      assert((await page.locator('#pa-talk').getAttribute('href')||'').startsWith('mailto:skiredj@gmail.com?'),locale+'/'+width+': personal email draft missing');
      assert.equal(errors.length,0,locale+'/'+width+': browser error(s): '+errors.join(' | '));
      await page.close();
      console.log('PASS: '+locale.toUpperCase()+' '+width+'px sample → reset → real 10-question report');
    }
  }
} finally{
  await browser.close();
}
