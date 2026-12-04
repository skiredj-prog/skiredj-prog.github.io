// After pnpm build, run node scripts/edition-n02.mjs OUTPUT_DIRECTORY
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {chromium} from '@playwright/test';
const out=process.argv[2], pdf='TENIR-N02-FR-decembre.pdf';
fs.mkdirSync(out,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe'});
const data=(url,type)=>'data:'+type+';base64,'+fs.readFileSync('dist'+url).toString('base64');
try {
for(const lang of ['en','ar','fr']){
 const file=path.join(out,'TENIR-02-'+lang+'.html');
 const html=fs.readFileSync('dist/magazine/n02/'+(lang==='fr'?'':lang+'/')+'index.html','utf8')
 .replace(/<link rel="stylesheet" href="([^"]+)">/g,(_,url)=>'<style>'+fs.readFileSync('dist'+url,'utf8').replace(/url\(["']?(\/[^"')]+\.woff2)["']?\)/g,(_,u)=>'url('+data(u,'font/woff2')+')')+'</style>')
 .replace('src="/magazine/n02/couverture-v2.png"','src="'+data('/magazine/n02/couverture-v2.png','image/png')+'"')
 .replaceAll('href="/magazine/n02/'+pdf+'"','href="'+pdf+'"')
 .replace(/href="\/magazine\/n02\/(?:(en|ar)\/)?"/g,(_,l)=>'href="TENIR-02-'+(l||'fr')+'.html"')
 .replaceAll('href="/','href="https://tenirlabs.cc/');
 fs.writeFileSync(file,html);
 const page=await browser.newPage({offline:true});
 await page.goto(pathToFileURL(file).href);
 for(const width of [320,390,1280]){
  await page.setViewportSize({width,height:850});
  await page.evaluate(()=>document.fonts.ready);
  if(!await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth && document.querySelectorAll('.delegation-steps li').length===4 && document.querySelector('.visible-count table').offsetHeight && document.querySelector('figure img').naturalWidth))throw Error(lang+width);
 }
 if(lang!=='fr')continue;
 await page.evaluate(qr=>{
  document.querySelector('#edito .mag-kicker').textContent='TENIR · N° 02 · Décembre 2026';
  document.querySelectorAll('.mag-toc .n').forEach(n=>n.append('  '));
  document.querySelector('#sommaire').insertAdjacentHTML('beforeend','<a class="online" href="https://tenirlabs.cc/magazine/n02/">'+qr+'<span>Lire en français, en anglais ou en arabe<br>tenirlabs.cc/magazine/n02/</span></a>');
  document.querySelectorAll('style,header,footer,body>a,.mag-actions,script').forEach(e=>e.remove());
  document.querySelectorAll('details').forEach(e=>e.open=true);
  document.querySelector('.mag-hero').insertAdjacentHTML('afterbegin','<div class="brand">TENIR</div>');
  document.querySelector('.mag-hero .mag-kicker').textContent='N° 02    ·    Édition du 4 décembre 2026';
 },fs.readFileSync('scripts/n02-qr.svg','utf8'));
 await page.addStyleTag({content:`
 .mag-toc ol{list-style:none;padding:0}.mag-toc .n{font-weight:bold;color:#954216;margin-right:8px}.online{display:flex;align-items:center;font-size:10pt;margin-top:5mm}
 @page{size:A5;margin:0}
 *{box-sizing:border-box;letter-spacing:normal;font-variant-ligatures:none}
 body,figure{margin:0}body{color:#142c48;font:12pt/1.42 Arial}
 section{position:relative;width:148mm;height:209.8mm;padding:15mm 12mm 16mm;break-before:page}
 .mag-hero{break-before:auto;background:#102844;color:white;padding-top:9mm}
 .brand{font:bold 35pt Georgia;margin-bottom:6mm}
 img{display:block;width:100%;height:auto}figcaption{font-size:8pt;color:#d8e6ed;margin-top:1mm}
 h1,h2,h3,.n02-quote{font:bold 1.75em/1.12 Georgia;margin:.45em 0}
 h1{font-size:2em}h3,.n02-quote{font-size:1.16em}
 p,ul,ol,li{margin:.56em 0}ul,ol{padding-left:1.3em}
 .mag-kicker{font:bold .84em Arial;color:#006e70;margin-bottom:1.2em}
 .mag-hero .mag-kicker{color:#ffbd83;margin:1.7em 0 .5em}
 a{color:#006466;text-decoration-thickness:.5pt}
 .mag-box,details,.delegation-steps li,.n02-evidence>div,blockquote{margin:.7em 0;padding:.65em .85em;background:#edf5f6;border-left:3px solid #087679}
 .delegation-steps{list-style:none;padding:0}
 .delegation-steps p{margin:.2em 0}
 .mag-small,small,caption,figcaption{font-size:.86em}
 .n02-quote,.n02-evidence strong{color:#974517}
 .n02-evidence strong{font:bold 1.45em Georgia}
 summary{display:block;font-weight:bold}table{width:100%;border-collapse:collapse;font-size:.93em}
 th,td{padding:.32em;text-align:left;border-bottom:1px solid #adc4cd}
 caption{text-align:left;margin:.6em 0}tr:last-child{background:#edf5f5}
 .folio{position:absolute;bottom:8mm;left:12mm;right:12mm;border-top:1px solid #9eb5c3;padding-top:2mm;font:9pt Arial}
 .folio span{float:right}#sources li{margin:.36em 0}
 `});
 console.log(await page.evaluate(()=>{
  return [...document.querySelectorAll('section')].map((e,i)=>{
   let size=12.5;
   do {e.style.fontSize=size+'pt';size-=.25}
   while(e.lastElementChild.getBoundingClientRect().bottom>e.getBoundingClientRect().bottom-57 && size>7);
   e.insertAdjacentHTML('beforeend','<div class="folio">TENIR   /   N° 02 <span>'+String(i+1).padStart(2,'0')+'</span></div>');
   return [e.id,size+.25];
  });
 }));
 await page.pdf({path:path.join(out,pdf),preferCSSPageSize:true,printBackground:true,tagged:true,outline:true});
}
}finally{await browser.close()}

