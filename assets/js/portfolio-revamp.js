/* Progressive enhancement; links and full archives work without JavaScript. */
(()=>{
 'use strict';
 function install({search,select,items,count,category,contents}){
  if(!search||!select)return;
  const filter=()=>{const term=search.value.trim().toLocaleLowerCase();let visible=0;for(const item of items){const area=select.value;item.hidden=!(contents(item).toLocaleLowerCase().includes(term)&&(!area||category(item).includes(area)));if(!item.hidden)visible++}count.textContent=visible+' '+count.dataset.countLabel;};search.addEventListener('input',filter);select.addEventListener('change',filter);filter();return filter;
 }
 install({search:document.querySelector('[data-contribution-search]'),select:document.querySelector('[data-contribution-area]'),items:[...document.querySelectorAll('[data-contribution]')],count:document.querySelector('[data-contribution-count]'),category:el=>[el.dataset.area],contents:el=>el.textContent});
 const articleSelect=document.querySelector('[data-writing-area]');
 const filter=install({search:document.querySelector('[data-writing-search]'),select:articleSelect,items:[...document.querySelectorAll('[data-writing-article]')],count:document.querySelector('[data-writing-count]'),category:el=>el.dataset.collections.split(' '),contents:el=>el.textContent});
 document.querySelectorAll('[data-writing-filter]').forEach(button=>button.addEventListener('click',()=>{articleSelect.value=button.dataset.writingFilter;filter();document.getElementById('archive').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});document.querySelector('[data-writing-search]').focus({preventScroll:true});}));
 document.querySelector('[data-print-cv]')?.addEventListener('click',()=>window.print());
})();
