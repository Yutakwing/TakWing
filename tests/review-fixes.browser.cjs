// Local browser regression only; no production accounts or email submissions.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const root=path.resolve(__dirname,'..');
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.ico':'image/x-icon'};
const server=http.createServer((req,res)=>{
 try{
  const url=new URL(req.url,'http://localhost');
  let p=path.resolve(root,'.'+decodeURIComponent(url.pathname).replace(/^\/TakWing\//,'/'));
  if(!p.startsWith(root+path.sep)&&p!==root)throw Error('outside');
  if(fs.statSync(p).isDirectory())p=path.join(p,'index.html');
  res.setHeader('Content-Type',types[path.extname(p)]||'application/octet-stream');fs.createReadStream(p).pipe(res);
 }catch{res.writeHead(404).end();}
});
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const base='http://127.0.0.1:'+server.address().port+'/TakWing/';
 const browser=await chromium.launch({channel:'chrome',headless:true});
 let cases=0;
 try{
  const context=await browser.newContext({viewport:{width:390,height:844},reducedMotion:'reduce'});
  await context.route('**/*',r=>new URL(r.request().url()).hostname==='127.0.0.1'?r.continue():r.fulfill({status:200,body:''}));
  const p=await context.newPage();p.setDefaultTimeout(8000);const errors=[];p.on('pageerror',e=>errors.push(e.message));
  for(const game of ['ankle','elbow','hip','knee','shoulder','shoulder-rotation'])for(const locale of ['en','zh-hant','zh-hans']){
   await p.goto(base+game+'-goniometry/?lang='+locale);
   const before=await p.evaluate(()=>({x:state.x,y:state.y}));
   await p.locator('#axis-handle').focus();await p.keyboard.press('ArrowRight');await p.keyboard.press('Shift+ArrowDown');
   const after=await p.evaluate(()=>({x:state.x,y:state.y}));
   assert.equal(after.x,before.x+1);assert.equal(after.y,before.y+5);
   assert.equal(await p.locator('#stationary-handle').getAttribute('tabindex'),'-1');
   await p.evaluate(()=>{state.stage=2;render()});
   await p.waitForFunction(()=>document.getElementById('stationary-handle').getAttribute('tabindex')==='0');
   let angle=await p.evaluate(()=>state.stationaryAngle);
   await p.locator('#stationary-handle').focus();await p.keyboard.press('ArrowRight');
   assert.equal(await p.evaluate(()=>state.stationaryAngle),((angle+1)%360+360)%360);
   await p.evaluate(()=>{state.stage=3;render()});
   await p.waitForFunction(()=>document.getElementById('moving-handle').getAttribute('tabindex')==='0');
   angle=await p.evaluate(()=>state.movingAngle);
   await p.locator('#moving-handle').focus();await p.keyboard.press('Shift+ArrowLeft');
   assert.equal(await p.evaluate(()=>state.movingAngle),((angle-5)%360+360)%360);
   assert.equal(await p.locator('#moving-handle').getAttribute('role'),'slider');
   assert(await p.locator('#goniometry-keyboard-help').isVisible());
   assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2),false);
   cases++;
  }
  console.log('PASS',cases,'game/locale keyboard checks, all three stages');
  for(const locale of ['','zh-hant/','zh-hans/']){
   const requests=[];const record=r=>requests.push(r.url());p.on('request',record);
   await p.goto(base+locale+'writing.html');await p.waitForLoadState('networkidle');
   assert(!requests.some(u=>/search-index(?:-inline\.js|\.json)/.test(u)),'No initial search download');
   await p.locator('.search-button:visible').first().click();await p.locator('.search-modal input').fill('goniometry');
   await p.locator('.search-results a').first().waitFor();
   assert(requests.some(u=>u.endsWith('search-index.json')));
   await p.keyboard.press('Escape');
   p.off('request',record);
  }
  console.log('PASS lazy search in three locales');
  // Network failures fall back to the portable inline index.
  await p.route('**/search-index.json',r=>r.fulfill({status:503,body:''}));
  await p.goto(base+'index.html');await p.locator('.search-button:visible').first().click();
  await p.locator('.search-modal input').fill('goniometry');await p.locator('.search-results a').first().waitFor();
  await p.unroute('**/search-index.json');console.log('PASS search fallback after HTTP failure');
  // A malicious title is rendered literally, never as executable markup.
  await p.addInitScript(()=>{window.SEARCH_INDEX=[{title:'<img src=x onerror="window.bad=true"> goniometry',description:'literal <b>text</b>',href:'./skills-lab.html'}]});
  await p.goto(base+'index.html');await p.locator('.search-button:visible').first().click();
  await p.locator('.search-modal input').fill('goniometry');assert.equal(await p.locator('.search-results img').count(),0);
  assert((await p.locator('.search-results').innerText()).includes('<img'));assert.equal(await p.evaluate(()=>window.bad),undefined);
  console.log('PASS escaped search rendering');
  assert.deepEqual(errors,[]);
  await context.close();
  const offline=await browser.newContext({viewport:{width:1280,height:900}});
  const filePage=await offline.newPage();await filePage.goto('file://'+path.join(root,'index.html'));
  await filePage.locator('.search-button:visible').first().click();await filePage.locator('.search-modal input').fill('goniometry');
  await filePage.locator('.search-results a').first().waitFor();await offline.close();console.log('PASS file:// search');
  // Validate CSP without contacting the production backend.
  const student=await browser.newContext({viewport:{width:390,height:844}});
  await student.route('**/*',r=>{
   const u=new URL(r.request().url());
   if(u.hostname!=='127.0.0.1')return r.fulfill({status:200,body:''});
   if(u.pathname.startsWith('/api/')){
    if(u.pathname==='/api/login')return r.fulfill({contentType:'application/json',headers:{'Access-Control-Allow-Origin':'*'},body:JSON.stringify({session_token:'a'.repeat(43),user:{username:'TEST001'},success:true})});
    if(u.pathname==='/api/me')return r.fulfill({contentType:'application/json',headers:{'Access-Control-Allow-Origin':'*'},body:JSON.stringify({user:{username:'TEST001'}})});
    return r.fulfill({contentType:'application/json',headers:{'Access-Control-Allow-Origin':'*'},body:JSON.stringify({games:[]})});
   }
   return r.continue();
  });
  const sp=await student.newPage();await sp.addInitScript(()=>{window.PHYSIO_SKILLS_API_BASE=location.origin;window.policyViolations=[];document.addEventListener('securitypolicyviolation',e=>window.policyViolations.push(e.violatedDirective))});
  await sp.goto(base+'student/login/');await sp.locator('[name=username]').fill('TEST001');await sp.locator('[name=password]').fill('local-test-only');
  await sp.locator('[data-login-form] button[type=submit]').click();await sp.waitForURL('**/student/dashboard/');
  assert.deepEqual(await sp.evaluate(()=>window.policyViolations),[]);await student.close();console.log('PASS student CSP and sign-in routing with mocked API');
 }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1});
