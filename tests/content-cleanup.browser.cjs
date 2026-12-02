// Read-only local QA; external services are intercepted.
const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const root=path.resolve(__dirname,'..'),baseline=process.env.BASELINE_ROOT;
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml','.jpg':'image/jpeg','.png':'image/png','.webp':'image/webp'};
const server=http.createServer((req,res)=>{try{let u=new URL(req.url,'http://localhost'),old=u.pathname.startsWith('/before/'),dir=old?baseline:root;if(!dir)throw Error('no baseline');let p=path.resolve(dir,'.'+decodeURIComponent(u.pathname).replace(/^\/(?:TakWing|before)\//,'/'));if(!p.startsWith(dir+path.sep))throw Error('outside');if(fs.statSync(p).isDirectory())p=path.join(p,'index.html');res.setHeader('Content-Type',types[path.extname(p)]||'application/octet-stream');fs.createReadStream(p).pipe(res);}catch{res.writeHead(404).end();}});
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port;const browser=await chromium.launch({channel:'chrome',headless:true});let n=0;try{
 const context=await browser.newContext({reducedMotion:'reduce'});await context.route('**/*',r=>new URL(r.request().url()).origin===origin?r.continue():r.fulfill({body:''}));
 await context.addInitScript(()=>{Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async t=>{window.copiedCitation=t}}})});
 const page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
 for(const width of [390,1280])for(const locale of ['', 'zh-hant/','zh-hans/']){
 await page.setViewportSize({width,height:844});
 for(const file of ['index.html','research.html','teaching.html','resources.html','publications.html']){
 await page.goto(origin+'/TakWing/'+locale+file);await page.evaluate(()=>document.fonts.ready);
 assert(!await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2),locale+file+' overflow');
 if(file==='index.html')assert.match(await page.locator('.pilot-affiliation').innerText(),/Saint Francis University|聖方濟各大學|圣方济各大学/);
 if(file==='research.html'){
 assert.equal(await page.locator('.project-case-study').count(),7);assert.equal(await page.locator('.project-detail[open]').count(),0);
 const summary=page.locator('.project-detail > summary').first();await summary.focus();await page.keyboard.press('Enter');assert(await page.locator('.project-detail').first().getAttribute('open')!==null);assert(await page.locator('.project-detail').first().locator('img').first().isVisible());await page.keyboard.press('Enter');
 for(const id of await page.locator('.project-index a').evaluateAll(es=>es.map(e=>e.hash.slice(1))))assert.equal(await page.locator('[id="'+id+'"]').count(),1);
 }
 if(file==='teaching.html'){const summary=page.locator('#movement-assessment details > summary');await summary.focus();await page.keyboard.press('Space');assert(await page.locator('#movement-assessment details').getAttribute('open')!==null);assert(await page.locator('#movement-assessment dd').last().isVisible());}
 if(file==='resources.html'){assert.equal(await page.locator('.resource-category-index a').count(),5);for(const id of await page.locator('.resource-category-index a').evaluateAll(es=>es.map(e=>e.hash.slice(1))))assert(await page.locator('[id="'+id+'"] h2').isVisible());}
 if(file==='publications.html'){const button=page.locator('.citation-copy').nth(1);await button.click();await page.waitForFunction(()=>window.copiedCitation);const citation=await page.evaluate(()=>copiedCitation);assert.match(citation,/Yu, T\. W\., Rowe, M\., & Frantz, J\./);assert(!/庾德/.test(citation));}
 if(!locale && ['research.html','teaching.html','resources.html'].includes(file)) await page.screenshot({path:'/tmp/takwing-cleanup-'+width+'-'+file+'.png',fullPage:true});
 n++;
 }
 if(baseline&&!locale){for(const f of ['research','teaching']){
 await page.goto(origin+'/before/'+f+'.html');const before=await page.evaluate(()=>document.documentElement.scrollHeight);
 await page.goto(origin+'/TakWing/'+f+'.html');const after=await page.evaluate(()=>document.documentElement.scrollHeight);
 assert(after<before*.8,`${f} should be substantially shorter: ${before} -> ${after}`);console.log(`${width}px ${f}: ${before} -> ${after} (${Math.round((1-after/before)*100)}% shorter)`);
 }}
 }
 for(const locale of ['zh-hant','zh-hans']){
 for(const name of fs.readdirSync(path.join(root,locale,'posts')).filter(f=>f.endsWith('.html'))){const html=fs.readFileSync(path.join(root,locale,'posts',name),'utf8');for(const m of html.matchAll(/<section class="writing-connection"[\s\S]*?<\/section>/g))for(const p of m[0].matchAll(/<p>([\s\S]*?)<\/p>/g))assert(/[\u3400-\u9fff]/.test(p[1]),locale+name+' untranslated bridge');}
 await page.goto(origin+'/TakWing/'+locale+'/media.html');assert.match(await page.locator('#talks').getAttribute('lang'),/^zh-/);assert(/[\u3400-\u9fff]/.test(await page.locator('iframe').first().getAttribute('title')));
 }
 // Native details remain usable without client JavaScript.
 const nojs=await browser.newContext({javaScriptEnabled:false});await nojs.route('**/*',r=>new URL(r.request().url()).origin===origin?r.continue():r.fulfill({body:''}));const p=await nojs.newPage();await p.goto(origin+'/TakWing/research.html#vr-acupuncture');const summary=p.locator('#vr-acupuncture details > summary');await summary.focus();await p.keyboard.press('Enter');assert(await p.locator('#vr-acupuncture details img').first().isVisible());await nojs.close();
 assert.deepEqual(errors,[]);console.log(`PASS ${n} core locale/viewport pages, keyboard and no-JS details, preserved project anchors, citation copying and translated bridges`);
}finally{await browser.close();await new Promise(r=>server.close(r));}})().catch(e=>{console.error(e);process.exitCode=1;});
