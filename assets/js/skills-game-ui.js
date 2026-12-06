/* Shared, optional presentation layer. Scoring remains in each activity. */
(() => {
 'use strict';
 const lang=(new URLSearchParams(location.search).get('lang')||document.documentElement.lang).toLowerCase();
 const traditional=lang==='zh-hant',chinese=/^zh/i.test(lang);
 const t=(en,hant,hans)=>chinese?(traditional?hant:hans):en;
 let prefs={muted:false,effects:false,volume:25};
 try{Object.assign(prefs,JSON.parse(localStorage.getItem('skills-audio-v1')||'{}'));}catch{}
 const activeEffects=new Set();
 const listening=location.pathname.includes('/breath-sounds/');
 window.SkillsAudio={get muted(){return prefs.muted},async cue(kind){
  if(prefs.muted||!prefs.effects||listening)return;
  const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)return;
  let ctx;
  try{ctx=new Audio();activeEffects.add(ctx);await ctx.resume();if(prefs.muted||!prefs.effects){await ctx.close();activeEffects.delete(ctx);return;}const gain=ctx.createGain(),osc=ctx.createOscillator(),now=ctx.currentTime;
   gain.connect(ctx.destination);osc.connect(gain);osc.frequency.setValueAtTime(kind==='success'?660:440,now);
   gain.gain.setValueAtTime(.0001,now);gain.gain.linearRampToValueAtTime(Math.max(0,Math.min(100,+prefs.volume))/100*.08,now+.025);gain.gain.exponentialRampToValueAtTime(.0001,now+.19);
   osc.start();osc.stop(now+.2);osc.onended=()=>{activeEffects.delete(ctx);ctx.close()};
  }catch{try{ctx?.close()}catch{}}
 }};
 const main=document.querySelector('main');if(!main)return;
 const settings=document.createElement('details');settings.className='skills-preferences';
 const summary=document.createElement('summary');summary.textContent=t('Sound settings','聲音設定','声音设置');settings.append(summary);
 const group=document.createElement('div');settings.append(group);
 function check(key,label){const l=document.createElement('label'),i=document.createElement('input');i.type='checkbox';i.checked=prefs[key];i.addEventListener('change',()=>{prefs[key]=i.checked;save()});l.append(i,document.createTextNode(label));group.append(l);}
 function save(){if(prefs.muted||!prefs.effects){for(const ctx of activeEffects){try{ctx.close()}catch{}}activeEffects.clear();}try{localStorage.setItem('skills-audio-v1',JSON.stringify(prefs))}catch{}window.dispatchEvent(new Event('skills-audio-change'));}
 check('muted',t('Mute all activity audio','靜音所有活動聲音','静音所有活动声音'));
 if(!listening){check('effects',t('Optional gentle feedback sounds','啟用輕柔回饋聲','启用轻柔反馈声'));const l=document.createElement('label');l.textContent=t('Feedback volume','回饋音量','反馈音量');const slider=document.createElement('input');slider.type='range';slider.min=0;slider.max=100;slider.value=prefs.volume;slider.setAttribute('aria-label',l.textContent);slider.addEventListener('input',()=>{prefs.volume=+slider.value;save()});l.append(slider);group.append(l);}
 else{const p=document.createElement('p');p.textContent='Feedback chimes are disabled while listening. The sample volume is controlled beside Play sound.';group.append(p);}
 document.querySelectorAll('[data-learning-check]').forEach(form=>form.addEventListener('submit',()=>{const result=form.querySelector('[data-learning-feedback]');if(result?.dataset.correct)window.SkillsAudio.cue(result.dataset.correct==='true'?'success':'retry')}));
 const first=main.querySelector('section');if(first)first.before(settings);else main.prepend(settings);
 // Keep the three arcade controls together; mode is a separate deliberate choice.
 const mode=document.getElementById('modeSwitchButton');if(mode)document.querySelector('.runner-controls')?.after(mode);
 // Secondary visitor metrics should not interrupt the clinical task.
 document.querySelectorAll('.activity-panel').forEach(panel=>{const d=document.createElement('details'),s=document.createElement('summary');s.textContent=panel.querySelector('h2')?.textContent||t('Activity totals','活動統計','活动统计');panel.before(d);d.className='skills-metrics';d.append(s,panel)});
 document.querySelectorAll('#feedback,[data-feedback],#feedbackText,#quizFeedback').forEach(el=>{el.setAttribute('role','status');el.setAttribute('aria-live','polite');el.classList.add('skills-feedback');});
 // Anatomical context is explicitly schematic and can be removed for independent practice.
 const board=document.querySelector('svg[data-game-board],svg[data-board]')||document.querySelector('.placement-board svg');
 if(board&&document.querySelector('[data-marker]')&&location.pathname.includes('/anterior-auscultation/')){
  const ns='http://www.w3.org/2000/svg',layer=document.createElementNS(ns,'g');layer.classList.add('skills-anatomy');layer.setAttribute('pointer-events','none');layer.setAttribute('aria-hidden','true');
  // Lung fields and rib contours are orientation aids, never scoring targets.
  layer.innerHTML='<path d="M340 160 C302 152 270 187 260 243 L249 416 Q300 450 345 403Z M380 160 C418 152 450 187 460 243 L471 416 Q420 450 375 403Z" fill="#348fbb" fill-opacity=".12" stroke="#39768c" stroke-width="2" stroke-dasharray="6 5"/>'+[190,224,258,292,326,360].map(y=>`<path d="M264 ${y} Q303 ${y+20} 343 ${y+9} M377 ${y+9} Q417 ${y+20} 456 ${y}" fill="none" stroke="#6b8b99" stroke-opacity=".45" stroke-width="2"/>`).join('');
  board.querySelector('[data-completed-sites]')?.before(layer);layer.style.display='none';
  const l=document.createElement('label'),i=document.createElement('input');i.type='checkbox';l.className='skills-layer-toggle';l.append(i,document.createTextNode(' Show schematic lung / rib context (approximate; not placement targets)'));i.addEventListener('change',()=>layer.style.display=i.checked?'':'none');board.before(l);
 }
 const visual=document.querySelector('[data-sound-visual]');
 if(visual){
  const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 440 230');svg.classList.add('skills-thorax');
  svg.innerHTML='<path d="M194 14v42c-48 4-99 32-114 85l-10 68h300l-10-68c-15-53-66-81-114-85V14" fill="none" stroke="#87a9af" stroke-width="3"/><path d="M202 70c-46-8-90 36-99 88l-7 34q53 13 106-12zM238 70c46-8 90 36 99 88l7 34q-53 13-106-12z" fill="#2b8aa5" fill-opacity=".22" stroke="#6bb6c4" stroke-width="2"/><g fill="none" stroke="#b7d5d7" stroke-width="5" stroke-linecap="round"><path d="M220 15v81m0-3-43 32m43-32 43 32m-86 0-29 28m29-28-3 42m89-42 29 28m-29-28 3 42"/></g><path d="M94 201q126-28 252 0" fill="none" stroke="#87a9af" stroke-width="2"/>';
  visual.prepend(svg);
  const guide=document.createElement('div');guide.className='skills-phase';guide.innerHTML='<strong data-phase-label>Ready</strong><progress data-phase-progress max="1" value="0" aria-label="Synthesised breathing cycle progress"></progress><p>Schematic airway · synthesised cycle guide. Frequency bars show audio energy, not lung movement.</p>';
  visual.after(guide);
 }
 // Expand the clinical map with readable station symbols without hiding direct access.
 document.querySelectorAll('.lab-stations article').forEach((el,i)=>{const span=el.querySelector('span');if(span){span.classList.add('skills-station-symbol');span.innerHTML=[
 '<svg viewBox="0 0 64 64"><rect x="8" y="9" width="48" height="34" rx="5"/><path d="M24 53h16M32 43v10M19 23h26M19 31h18"/></svg>',
 '<svg viewBox="0 0 64 64"><rect x="6" y="19" width="52" height="27" rx="10"/><circle cx="23" cy="32" r="6"/><circle cx="41" cy="32" r="6"/><path d="M16 19v-7h32v7"/></svg>',
 '<svg viewBox="0 0 64 64"><path d="M14 49V23h36v26M8 49h48M23 23v-9h18v9M32 28v16M24 36h16"/></svg>'
 ][i%3];span.setAttribute('aria-hidden','true');}});
})();
