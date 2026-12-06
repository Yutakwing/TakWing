// Behavioural regression checks for public mini-games; no external services are contacted.
const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const root=path.resolve(__dirname,'..'),out=process.env.REVIEW_OUTPUT||'/tmp/takwing-game-qa';fs.mkdirSync(out,{recursive:true});
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml','.jpg':'image/jpeg','.png':'image/png','.webp':'image/webp'};
const server=http.createServer((req,res)=>{try{let file=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://x').pathname).replace(/^\/TakWing\//,'/'));if(!file.startsWith(root+path.sep))throw Error('outside');if(fs.statSync(file).isDirectory())file=path.join(file,'index.html');res.setHeader('Content-Type',types[path.extname(file)]||'application/octet-stream');fs.createReadStream(file).pipe(res);}catch{res.writeHead(404).end();}});
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port;const browser=await chromium.launch({channel:'chrome',headless:true});const errors=[];let routes=0;try{
 const context=await browser.newContext({reducedMotion:'reduce'});await context.route('**/*',r=>new URL(r.request().url()).origin===origin?r.continue():r.fulfill({body:''}));const page=await context.newPage();page.on('pageerror',e=>errors.push(e.message));
 const gon=['elbow','shoulder','shoulder-rotation','hip','knee','ankle'].map(x=>x+'-goniometry/');
 const cardio=['anterior-auscultation','posterior-auscultation','chest-percussion','chest-expansion','breath-sounds'].map(x=>'cardiorespiratory/'+x+'/');
 const other=['typing-test/','ai-literacy-check.html','reasoning-runner.html','clinical-readiness-lab.html'];
 if(!process.env.SKIP_LAYOUT) for(const width of [390,1280])for(const route of [...gon,...cardio,...other,...gon.map(x=>x+'?lang=zh-hant'),...gon.map(x=>x+'?lang=zh-hans'),...other.filter(x=>x.endsWith('.html')).map(x=>'zh-hant/'+x),...other.filter(x=>x.endsWith('.html')).map(x=>'zh-hans/'+x)]){
  await page.setViewportSize({width,height:844});const response=await page.goto(origin+'/TakWing/'+route);assert.equal(response.status(),200,route);await page.evaluate(()=>document.fonts.ready);
  assert(!await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2),route+' overflow '+width);
  assert.equal(await page.locator('input[type=password]').count(),0);
  const panel=page.locator('.learning-check');assert.equal(await panel.count(),1,route);
  await panel.locator('summary').click();await panel.locator('button').click();assert(await panel.locator('[data-learning-feedback]').innerText());
  const correct=await panel.locator('[data-learning-data]').evaluate(el=>JSON.parse(el.textContent).correct);
  await panel.locator('input[value="'+correct+'"]').check();await panel.locator('button').click();assert.equal(await panel.locator('[data-learning-feedback]').getAttribute('data-correct'),'true');
  if(/zh-han/.test(route))assert(/[\u3400-\u9fff]/.test(await panel.locator('legend').innerText()));
  if(width===390&&['hip-goniometry/','cardiorespiratory/breath-sounds/','reasoning-runner.html'].includes(route))await page.screenshot({path:path.join(out,route.replaceAll('/','-')+'mobile.png'),fullPage:true});
  routes++;
 }

 for(const width of [375,390,1280])for(const route of ['reasoning-runner.html','clinical-readiness-lab.html']){
  await page.setViewportSize({width,height:667});await page.goto(origin+'/TakWing/'+route);
  const card=page.locator(route.startsWith('reasoning')?'#startOverlay .overlay-card':'#readinessStart .lab-card');
  assert(await card.evaluate(el=>{const p=el.parentElement,box=el.getBoundingClientRect(),outer=p.getBoundingClientRect();return box.top>=outer.top-2&&box.bottom<=outer.bottom+2}),route+' card clipped '+width);
  if(route.startsWith('reasoning'))assert.equal(await page.locator('.runner-controls #modeSwitchButton').count(),0);
 }
 await page.goto(origin+'/TakWing/elbow-goniometry/');
 await page.locator('.skills-preferences summary').click();
 const mute=page.locator('.skills-preferences input[type=checkbox]').first();await mute.check();await page.reload();
 assert.equal(await page.evaluate(()=>window.SkillsAudio.muted),true);
 await page.locator('.skills-preferences summary').click();await page.locator('.skills-preferences input[type=checkbox]').first().uncheck();

 for(const route of ['reasoning-runner.html','clinical-readiness-lab.html']){
  await page.setViewportSize({width:390,height:844});await page.goto(origin+'/TakWing/'+route);await page.evaluate(()=>document.documentElement.dataset.theme='dark');
  await page.locator('.skills-preferences summary').click();
  assert(await page.locator('.skills-preferences').evaluate(el=>{const c=getComputedStyle(el);return c.color!==c.backgroundColor}));
  await page.screenshot({path:path.join(out,route.replace('.html','')+'-dark-mobile.png'),fullPage:true});
 }
 console.log('PASS question card bounds, separate mode control and persisted audio mute');
 await page.goto(origin+'/TakWing/cardiorespiratory/anterior-auscultation/');
 await page.locator('.skills-layer-toggle input').check();assert(await page.locator('.skills-anatomy').isVisible());
 await page.locator('[data-hint]').click();assert(await page.locator('[data-guided-halo]').isVisible());
 await page.locator('[data-marker]').focus();await page.keyboard.press('ArrowLeft');assert(!await page.locator('[data-guided-halo]').isVisible());
 console.log('PASS layout, translated explanations and feedback:',routes,'route/viewport combinations');
 await page.setViewportSize({width:1280,height:900});
 for(const route of gon){
  await page.goto(origin+'/TakWing/'+route);
  await page.locator('#hint-button').click();
  assert(await page.locator('#game-board circle[stroke="#b36c0f"]').count(),route+' guided axis halo');
  await page.locator('#restart-button').click();
  assert.equal(await page.locator('#game-board circle[stroke="#b36c0f"]').count(),0);
  const padBeforeActions=await page.locator('.goniometry-adjust').evaluate(el=>Boolean(el.nextElementSibling?.querySelector('#check-button'))||el.nextElementSibling?.id==='check-button');
  assert(padBeforeActions,route+' adjustment pad should precede action bar');
  await page.evaluate(()=>{const target=typeof setup==='function'?setup():correct;state.x=target.axis.x;state.y=target.axis.y;render();});await page.locator('#check-button').click();
  await page.evaluate(()=>{const target=typeof setup==='function'?setup():correct;state.stationaryAngle=target.stationaryAngle;render();});await page.locator('#check-button').click();
  await page.evaluate(()=>{const target=typeof setup==='function'?setup():correct;state.stationaryAngle=target.stationaryAngle+30;state.movingAngle=target.movingAngle;render();});await page.locator('#check-button').click();
  assert(!await page.locator('#check-button').isDisabled(),route+' must reject a moved stationary arm');
  await page.evaluate(()=>{const target=typeof setup==='function'?setup():correct;state.stationaryAngle=target.stationaryAngle;state.movingAngle=target.movingAngle;render();});await page.locator('#check-button').click();
  assert(await page.locator('#check-button').isDisabled());assert(await page.evaluate(()=>state.score<120&&state.score>=0),route+' extra check penalty');
  await page.locator('#unmarked-practice').check();assert(await page.locator('body').evaluate(el=>el.classList.contains('unmarked-practice')));
 }
 console.log('PASS all six goniometry final-alignment checks, retry scoring and unmarked practice');
 async function clickSvg(selector,x,y){await page.locator(selector).scrollIntoViewIfNeeded();const p=await page.locator(selector).evaluate((svg,{x,y})=>{const point=svg.createSVGPoint();point.x=x;point.y=y;const screen=point.matrixTransform(svg.getScreenCTM());return {x:screen.x,y:screen.y};},{x,y});await page.mouse.click(p.x,p.y);}
 for(const [route,key] of [[cardio[0],'ANTERIOR_AUSCULTATION_SITES'],[cardio[1],'POSTERIOR_AUSCULTATION_SITES'],[cardio[2],'PERCUSSION_SITES']]){
  await page.goto(origin+'/TakWing/'+route);
  const points=await page.evaluate(key=>eval(key).map(({x,y})=>({x,y})),key);
  for(const point of points){await clickSvg('[data-game-board]',360,300);await page.locator('[data-check]').click();await clickSvg('[data-game-board]',point.x,point.y);await page.locator('[data-check]').click();}
  assert(await page.locator('[data-completion]').isVisible(),route+': '+await page.locator('[data-feedback]').innerText());
  assert.match(await page.locator('[data-completion-message]').innerText(),/First-check matches: 0/);
  assert.equal(await page.locator('[data-score]').innerText(),'0');
 }
 console.log('PASS three placement games have no artificial 60% score floor');
 await page.goto(origin+'/TakWing/cardiorespiratory/chest-expansion/');
 await clickSvg('[data-board]',360,350);await page.locator('[data-check]').click();await page.locator('[data-check]').click();
 const expiration=Number((await page.locator('[data-feedback]').innerText()).match(/([0-9]+\.[0-9]) cm/)[1]);
 await page.locator('[data-exp]').fill(String(expiration));await page.locator('[data-check]').click();
 const inspiration=Number((await page.locator('[data-feedback]').innerText()).match(/([0-9]+\.[0-9]) cm/)[1]);
 await page.locator('[data-insp]').fill(String(inspiration));await page.locator('[data-check]').click();await page.locator('[data-calc]').fill((inspiration-expiration).toFixed(1));
 await page.locator('[data-exp]').fill('0');await page.locator('[data-check]').click();assert(!await page.locator('[data-completion]').isVisible());
 await page.locator('[data-exp]').fill(String(expiration));await page.locator('[data-check]').click();assert(await page.locator('[data-completion]').isVisible());
 console.log('PASS chest calculation revalidates previously entered measurements');
 for(const route of ['reasoning-runner.html','clinical-readiness-lab.html']){
  await page.setViewportSize({width:390,height:844});await page.goto(origin+'/TakWing/'+route);await page.locator('.search-button:visible').click();const search=page.locator('input[type=search]');await search.pressSequentially('wasd e space');assert.equal(await search.inputValue(),'wasd e space');await page.keyboard.press('Escape');
 }
 await page.goto(origin+'/TakWing/reasoning-runner.html');await page.locator('#studyButton').click();const seen=new Set();
 for(let index=0;index<6;index++){
  const question=await page.locator('#questionText').innerText();assert(!seen.has(question));seen.add(question);
  const correct=await page.evaluate(q=>{const item=REASONING_RUNNER_CONTENT.questions.find(x=>x.question===q);return item.answers[item.correct];},question);
  await page.locator('#answerButtons button').filter({hasText:correct}).click();await page.locator('#continueButton').click();
 }
 assert.match(await page.locator('#finalScore').innerText(),/6 \/ 6/);assert.match(await page.locator('#gameOverTitle').innerText(),/Question practice/);
 assert(await page.locator('#bestScore').evaluate(el=>el.parentElement.hidden));await page.locator('#modeSwitchButton').click();assert(await page.locator('#startOverlay').isVisible());await page.locator('#startButton').click();assert(!await page.locator('#bestScore').evaluate(el=>el.parentElement.hidden));
 console.log('PASS editable search and untimed practice covering every question exactly once');
 await page.goto(origin+'/TakWing/ai-literacy-check.html');
 const answers=await page.evaluate(()=>questions.map(q=>q[3]));for(let i=0;i<answers.length;i++)await page.locator('input[name="q'+i+'"][value="'+answers[i]+'"]').check();await page.locator('#literacy-quiz button[type=submit]').click();
 assert.match(await page.locator('#quiz-result').innerText(),/15\/15/);
 await page.goto(origin+'/TakWing/typing-test/');await page.locator('#start-button').click();const word=await page.locator('.word.is-current').innerText();const input=page.locator('input[type=text]');await input.fill(word.slice(0,1)+' ');assert.equal(await page.locator('.word.is-current').getAttribute('data-index'),'1');assert(!/100%/.test(await page.locator('#accuracy-value').innerText()));
 console.log('PASS optional quiz demographics and typing omission/mobile input checks');
 await page.goto(origin+'/TakWing/clinical-readiness-lab.html');await page.locator('#readinessStartButton').click();
 for(const id of ['ai','vr','simulation']){
  await page.locator('[data-readiness-station="'+id+'"]').click();await page.locator('#dialogueButtons button').first().click();
  const correct=await page.evaluate(id=>CLINICAL_READINESS_CONTENT.stations[id].correct,id);
  if(id==='ai'){await page.locator('#quizAnswers button').nth((correct+1)%3).click();await page.locator('#quizRetry').click();}
  await page.locator('#quizAnswers button').nth(correct).click();await page.locator('#quizContinue').click();
 }
 await page.locator('[data-readiness-station="gate"]').click();assert(await page.locator('#readinessComplete').isVisible());
 assert.match(await page.locator('.lab-completion-list strong').first().innerText(),/Reviewed after feedback/);
 console.log('PASS all three revised learning stations distinguish first responses from review');

 await page.goto(origin+'/TakWing/cardiorespiratory/breath-sounds/?test=1&case=vesicular');await page.locator('[data-play]').click();await page.locator('[data-answer="vesicular"]').click();await page.locator('[data-check]').click();assert.match(await page.locator('[data-feedback]').innerText(),/complete sample/);await page.waitForTimeout(1450);await page.locator('[data-check]').click();assert.match(await page.locator('[data-feedback]').innerText(),/Correct/);

 const typing=await context.newPage();await typing.clock.install();await typing.goto(origin+'/TakWing/typing-test/');await typing.locator('#start-button').click();
 const partial=(await typing.locator('.word.is-current').innerText()).slice(0,2);await typing.locator('input[type=text]').fill(partial);await typing.clock.fastForward(60001);assert(await typing.locator('#results-panel').isVisible());assert.equal(await typing.locator('#correct-keys').innerText(),String(partial.length));await typing.close();
 const audio=await context.newPage();await audio.addInitScript(()=>{Math.random=()=>0;});await audio.goto(origin+'/TakWing/cardiorespiratory/breath-sounds/?test=1&case=vesicular');
 await audio.locator('[data-play]').click();
 await audio.locator('[data-volume]').evaluate(el=>{el.value='0';el.dispatchEvent(new Event('input',{bubbles:true}))});
 await audio.waitForTimeout(1450);await audio.locator('[data-answer="vesicular"]').click();await audio.locator('[data-check]').click();
 assert.match(await audio.locator('[data-feedback]').innerText(),/complete sample/);assert.equal(await audio.locator('[data-phase-progress]').evaluate(el=>el.value),0);
 await audio.locator('[data-volume]').evaluate(el=>{el.value='70';el.dispatchEvent(new Event('input',{bubbles:true}))});
 // Listening credit survives a stopped replay; a pending replay cannot lock the next round.
 await audio.locator('[data-play]').click();await audio.waitForTimeout(1450);
 await audio.locator('[data-play]').click();await audio.waitForTimeout(50);await audio.locator('[data-stop]').click();
 await audio.evaluate(()=>{const original=AudioContext.prototype.resume;window.originalResume=original;AudioContext.prototype.resume=function(){return new Promise((resolve,reject)=>{window.releaseResume=()=>original.call(this).then(resolve,reject);});};});
 await audio.locator('[data-play]').click();await audio.locator('[data-answer="vesicular"]').click();await audio.locator('[data-check]').click();assert.match(await audio.locator('[data-feedback]').innerText(),/Correct/);await audio.locator('[data-check]').click();
 await audio.evaluate(()=>{AudioContext.prototype.resume=window.originalResume;window.releaseResume();});
 await audio.waitForTimeout(100);assert(!await audio.locator('[data-play]').isDisabled());
 assert.equal(await audio.locator('[data-phase-progress]').evaluate(el=>el.value),0);
 for(const name of ['bronchial','wheeze','fine-crackles','coarse-crackles']){
  await audio.locator('[data-play]').click();await audio.waitForTimeout(1450);await audio.locator('[data-answer="'+name+'"]').click();await audio.locator('[data-check]').click();assert.match(await audio.locator('[data-feedback]').innerText(),/Correct/);await audio.locator('[data-check]').click();
 }
 assert(await audio.locator('[data-completion]').isVisible());assert.match(await audio.locator('[data-completion-message]').innerText(),/5 of 5/);await audio.close();
 const silent=await context.newPage();await silent.addInitScript(()=>{window.AudioContext=undefined;window.webkitAudioContext=undefined;});await silent.goto(origin+'/TakWing/cardiorespiratory/breath-sounds/');await silent.locator('[data-play]').click();assert.match(await silent.locator('[data-feedback]').innerText(),/Audio is unavailable/);await silent.locator('[data-answer]').first().click();await silent.locator('[data-check]').click();assert.equal(await silent.locator('[data-attempts]').innerText(),'0');await silent.close();
 console.log('PASS unfinished typing characters, all five audio rounds and unavailable-audio rejection');
 assert.deepEqual(errors,[]);
 fs.writeFileSync(path.join(out,process.env.SKIP_LAYOUT?'completion-results.json':'results.json'),JSON.stringify({routes,errors,result:'Passed'},null,2));console.log('PASS full-sample listening gate; no page errors');
 }finally{await browser.close();await new Promise(r=>server.close(r));}})().catch(e=>{console.error(e);process.exitCode=1;});
