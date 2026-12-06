(() => {
 'use strict';
 document.querySelectorAll('.learning-check').forEach(panel=>{
  const data=JSON.parse(panel.querySelector('[data-learning-data]').textContent);
  const requested=new URLSearchParams(location.search).get('lang');
  const locale=requested==='zh-hant'||document.documentElement.lang==='zh-Hant'?'zh-hant':requested==='zh-hans'||document.documentElement.lang==='zh-Hans'?'zh-hans':'en';
  const q=data.translations[['en','zh-hant','zh-hans'].indexOf(locale)];
  data.ui=data.uiLocales[locale];data.correct=q[2];data.why=q[3];
  panel.lang=locale==='en'?'en':locale==='zh-hant'?'zh-Hant':'zh-Hans';
  panel.querySelector('summary').textContent=data.ui[0];
  panel.querySelector('legend').textContent=q[0];
  panel.querySelectorAll('label').forEach(label=>label.querySelector('span').textContent=q[1][Number(label.querySelector('input').value)]);
  panel.querySelector('button').textContent=data.ui[1];
  panel.querySelector(':scope > p:not(.learning-limit)').textContent=data.ui[5];
  panel.querySelector('.learning-limit').textContent=data.ui[7];
  const reference=panel.querySelector(':scope > a');if(reference)reference.textContent=data.ui[6];
  const form=panel.querySelector('form'),feedback=panel.querySelector('[data-learning-feedback]');
  const labels=[...form.querySelectorAll('label')];
  // Shuffle displayed options while preserving their original answer keys.
  labels.map(label=>({label,order:Math.random()})).sort((a,b)=>a.order-b.order).forEach(({label})=>form.querySelector('fieldset').append(label));
  form.querySelector('button').hidden=false;
  form.addEventListener('submit',event=>{
   event.preventDefault();const selected=form.querySelector('input:checked');
   if(!selected){feedback.textContent=data.ui[2];return;}
   const correct=Number(selected.value)===data.correct;
   feedback.textContent=(correct?data.ui[4]:data.ui[3])+data.why;
   feedback.dataset.correct=String(correct);
  });
 });
})();
