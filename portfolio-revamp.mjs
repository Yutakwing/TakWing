import {publicPrivacy,privacyTitle,privacySummary} from './portfolio-privacy.mjs';
import fs from 'node:fs';
import {escapeHtml as esc} from './writing-architecture.mjs';
import {choose,copy,interests,subjects,categories,roles,statuses,collectionLabels} from './portfolio-revamp-content.mjs';
export const contributions=JSON.parse(fs.readFileSync(new URL('./data/portfolio-contributions.json',import.meta.url),'utf8'));
const text=(l,k)=>choose(l,copy[k]);
const link=(href,label,cls='')=>`<a${cls?` class="${cls}"`:''} href="${esc(href)}">${esc(label)}</a>`;
const section=(id,title,body)=>`<section id="${id}" class="revamp-section"><h2>${esc(title)}</h2>${body}</section>`;
const hero=(eyebrow,title,intro)=>`<section class="revamp-intro"><p class="eyebrow">${esc(eyebrow)}</p><h1>${esc(title)}</h1><p class="revamp-lede">${esc(intro)}</p></section>`;
// Balanced extraction preserves complete existing research evidence and stable anchor IDs.
export function extractElement(html,tag,predicate){
 const startTags=[...html.matchAll(new RegExp(`<${tag}\\b[^>]*>`,'g'))];const match=startTags.find(m=>predicate(m[0]));if(!match)return '';
 const re=new RegExp(`<\\/?${tag}\\b[^>]*>`,'g');re.lastIndex=match.index;let depth=0,m;
 while((m=re.exec(html))){depth+=m[0].startsWith('</')?-1:1;if(depth===0)return html.slice(match.index,re.lastIndex);}throw new Error(`Unbalanced ${tag}`);
}
const idBlock=(html,id)=>extractElement(html,'section',tag=>new RegExp(`id=["']${id}["']`).test(tag));
const classBlock=(html,tag,cls)=>extractElement(html,tag,t=>new RegExp(`class=["'][^"']*\\b${cls}\\b`).test(t));
function recordCard(r,l,{compact=false,anchor=false}={}){
 return `<article${anchor?` id="contribution-${r.id}"`:""} class="revamp-card" data-contribution data-area="${r.category}"><p class="eyebrow">${esc(choose(l,categories[r.category]))}</p><h3>${esc(choose(l,r.title))}</h3>${compact?'':`<p class="revamp-status">${esc(choose(l,statuses[r.status]))}</p><p class="revamp-role"><strong>${text(l,'role')}:</strong> ${esc(choose(l,roles[r.role]))}</p>`}<p>${esc(choose(l,r.summary))}</p>${link(r.href,text(l,'explore')+' →')}</article>`;
}
const cards=(ids,l,compact=false)=>`<div class="revamp-grid">${ids.map(id=>{const r=contributions.find(r=>r.id===id);if(!r)throw Error(id);return recordCard(r,l,{compact})}).join('')}</div>`;
function interestSection(l){return section('interests',text(l,'interests'),`<div class="revamp-interest-grid">${interests.map(([title,summary,href])=>`<article><h3>${link(href,choose(l,title))}</h3><p>${esc(choose(l,summary))}</p></article>`).join('')}</div>`);}
const actions=l=>`<div class="revamp-actions">${link('./teaching.html',text(l,'teaching'),'primary-link')}${link('./research.html',choose(l,['View research','了解研究','了解研究']),'secondary-link')}</div>`;
export function revampMeta(l,type,title,description){
 const titles={home:[choose(l,['Tak Wing Yu (Tommy) | Physiotherapy Educator & Researcher','庾德榮｜物理治療教育與研究','庾德荣｜物理治疗教育与研究']),text(l,'lede')+' '+text(l,'introduction')],teaching:[text(l,'teaching'),text(l,'teachingIntro')],research:[choose(l,['Research & scholarship','研究與學術工作','研究与学术工作']),text(l,'researchIntro')],resources:[text(l,'resources'),text(l,'resourceIntro')],contributions:[text(l,'catalogue'),text(l,'catalogueIntro')],'professional-learning':[choose(l,['Professional learning & exchange','專業學習與交流','专业学习与交流']),choose(l,['How professional learning, clinical experience and scholarly exchange inform my teaching.','專業學習、臨床經驗及學術交流如何支持我的教學。','专业学习、临床经验和学术交流如何支持我的教学。'])],cv:[text(l,'cv'),choose(l,['Education, appointments, teaching, research and scholarly outputs.','學歷、任職、教學、研究及學術成果。','学历、任职、教学、研究及学术成果。'])],writing:[text(l,'writing'),text(l,'writingIntro')],media:[text(l,'talks'),choose(l,['Invited presentations, conference contributions and professional exchange.','受邀演講、會議報告及專業交流。','受邀演讲、会议报告和专业交流。'])],contact:[text(l,'contact'),text(l,'collaborationText')]};
 if(type==='privacy')return [choose(l,privacyTitle),choose(l,privacySummary)];
 return titles[type]?[titles[type][0]+(type==='home'?'':' | '+choose(l,['Tak Wing Yu','庾德榮','庾德荣'])),titles[type][1]]:[title,description];
}
export function navLabel(l,key,fallback){return key==='about'?text(l,'profile'):key==='teaching'?text(l,'teaching'):key==='collaborate'||key==='contact'?text(l,'contact'):fallback;}
export function revampBody({localeKey:l,pageType:type,body,post,context:c}){
 if(post)return body;
 const root=l==='en'?'.':'..';
 if(type==='home'){
  const recent=c.articles.slice(0,3);
  return `<article class="revamp-page revamp-home"><section class="revamp-hero"><div><p class="eyebrow">${text(l,'identity')}</p><h1>${choose(l,['Tak Wing Yu','庾德榮','庾德荣'])}</h1><p class="revamp-appointment">${text(l,'appointment')}</p><h2>${text(l,'headline')}</h2><p class="revamp-lede">${text(l,'lede')}</p><p>${text(l,'introduction')}</p>${actions(l)}</div><figure><img src="${root}/assets/profile-tak-wing-yu-portrait.jpg" width="900" height="1200" alt="${text(l,'portrait')}" fetchpriority="high" decoding="async"></figure></section><div class="revamp-proof"><span>${text(l,'phd')}</span><span>${text(l,'award')}</span>${link('./publications.html',text(l,'publications'))}</div>
  ${interestSection(l)}
  ${section('featured-work',text(l,'selected'),cards(['movement','curriculum','physiology'],l,true)+`<p>${link('./contributions.html',text(l,'catalogueLink')+' →')}</p>`)}
  ${section('visitor-paths',text(l,'starting'),`<div class="revamp-grid">${[
   [['For educators','教育工作者','教育工作者'],['Teaching designs, assessment and programme contribution.','教學設計、評估及課程工作。','教学设计、评估和课程工作。'],'./teaching.html',text(l,'teaching')],
   [['For researchers and collaborators','研究員與合作夥伴','研究员与合作伙伴'],['Research questions, publications and funded collaboration.','研究問題、學術出版及獲資助的合作。','研究问题、学术出版及获资助的合作。'],'./research.html',choose(l,['Explore research','了解研究','了解研究'])],
   [['For students','學生','学生'],['Public practice activities with explanation and feedback.','提供解釋及回饋的公開練習活動。','提供解释和反馈的公开练习活动。'],'./skills-lab.html',text(l,'openLab')]
  ].map(([a,b,url,label])=>`<article class="revamp-card"><h3>${choose(l,a)}</h3><p>${choose(l,b)}</p>${link(url,label+' →')}</article>`).join('')}</div>`)}
  ${section('recent-publications',text(l,'publications'),`<ul class="revamp-publications">${c.publications.slice(0,3).map(p=>`<li><span>${esc(String(p.year))}</span>${link('./publications.html',p.title)}<small lang="en">${esc(p.journal)}</small></li>`).join('')}</ul><p>${link('./publications.html',text(l,'publications')+' →')} · ${link('./media.html#talks',text(l,'talks'))}</p>`)}
  ${section('recent-writing',text(l,'latest'),`<div class="revamp-grid">${recent.map(p=>`<article class="revamp-card"><time datetime="${p.date}">${esc(p.dateLabel)}</time><h3>${link(p.href,p.title)}</h3><p>${esc(p.summary)}</p></article>`).join('')}</div><p>${link('./writing.html',text(l,'writing')+' →')}</p>`)}
  ${section('collaboration',text(l,'collaboration'),`<p>${text(l,'collaborationText')}</p>${link('./contact.html',text(l,'contact')+' →','primary-link')}`)}</article>`;
 }
 if(type==='teaching')return `<article class="revamp-page">${hero(text(l,'identity'),text(l,'teaching'),text(l,'teachingIntro'))}<nav class="revamp-section-nav" aria-label="${text(l,'teaching')}">${[['subjects',text(l,'subjects')],['teaching-in-practice',text(l,'teachingDesigns')],['educational-development',text(l,'leadership')],['educator-tools',text(l,'resources')]].map(([id,label])=>link('#'+id,label)).join('')}</nav>
 ${section('subjects',text(l,'subjects'),`<ul class="revamp-chips">${subjects.map(s=>`<li>${choose(l,s)}</li>`).join('')}</ul>`)}
 ${section('teaching-approach',text(l,'approach'),`<p>${text(l,'approachText')}</p>`)}
 ${section('teaching-in-practice',text(l,'teachingDesigns'),`<div id="movement-assessment">${cards(['movement','physiology','quizzes'],l)}</div><div id="simulation-learning">${cards(['cardio','communication','clinical-education'],l)}</div>`)}
 ${section('teaching-curriculum',choose(l,['Curriculum, assessment and shared standards','課程、評估及共同標準','课程、评估和共同标准']),cards(['curriculum','moderation'],l))}
 ${section('educational-development',text(l,'leadership'),`<p>${text(l,'leadershipIntro')}</p>${cards(['year-one','educator-development','support'],l)}<p>${link('./contributions.html',text(l,'catalogueLink')+' →')} · ${link('./professional-learning.html',choose(l,['Professional learning and exchange','專業學習與交流','专业学习与交流']))}</p>`)}
 ${section('technology-learning',choose(l,['Purposeful educational technology','有目的的教育科技','有目的的教育技术']),cards(['acupuncture','technology','ai-workflows'],l))}
 ${section('teaching-reflection',choose(l,['Reflect, evaluate and refine','反思、評估與改進','反思、评估与改进']),`<p>${text(l,'evidence')}</p>${link('./writing.html',text(l,'writing')+' →')}`)}
 ${section('educator-tools',text(l,'resources'),`<p>${text(l,'worksheetDescription')}</p><div class="revamp-actions">${link('./simulation-debrief-guide.html',text(l,'worksheet'),'primary-link')}${link('./skills-lab.html',text(l,'openLab'),'secondary-link')}${link('./resources.html',text(l,'resources'))}</div>`)}</article>`;
 if(type==='resources')return `<article class="revamp-page">${hero(text(l,'resources'),text(l,'resources'),text(l,'resourceIntro'))}${section('educator-tools',text(l,'worksheet'),`<p>${text(l,'worksheetDescription')}</p>${link('./simulation-debrief-guide.html',text(l,'worksheet'),'primary-link')}`)}${section('design-guidance',choose(l,['Teaching design guidance','教學設計指引','教学设计指导']),cards(['movement','quizzes','acupuncture'],l,true))}${section('public-practice',text(l,'openLab'),`<p>${text(l,'noAccount')}</p>${link('./skills-lab.html',text(l,'openLab'),'primary-link')}`)}${section('continue-learning',choose(l,['Continue exploring','繼續探索','继续探索']),`<p>${link('./teaching.html',text(l,'teaching'))} · ${link('./notes.html',text(l,'notes'))} · ${link('./professional-learning.html',text(l,'talks'))}</p>`)}</article>`;
 if(type==='research'){
  if(!body.includes('project-case-studies'))return body;
  const evidence=idBlock(body,'implementation-evidence'),funding=idBlock(body,'funded-education');
  let cases=classBlock(body,'div','project-case-studies');
  for(const project of c.projects){const start=cases.indexOf(`id="${project.id}"`);if(start<0)throw Error(`Missing project ${project.id}`);const end=cases.indexOf('</header>',start);cases=cases.slice(0,end)+`<p class="revamp-role"><strong>${text(l,'role')}:</strong> ${esc(project.role)}</p>`+cases.slice(end);}
  return `<article class="revamp-page">${hero(choose(l,['Research & scholarship','研究與學術工作','研究与学术工作']),choose(l,['Research','研究','研究']),text(l,'researchIntro'))}<div class="revamp-actions">${link('./publications.html',text(l,'publications'),'primary-link')}${link('#funded-education',choose(l,['Funded projects','獲資助項目','获资助项目']),'secondary-link')}${link('#case-studies',choose(l,['Projects and evidence','項目與證據','项目与证据']))}</div>${funding}${evidence}${idBlock(body,'case-studies')}${classBlock(body,'nav','project-index')}${cases}<p>${link('./contributions.html',text(l,'catalogueLink')+' →')}</p></article>`;
 }
 if(type==='about'){
  const profile=classBlock(body,'section','merged-about-profile').replace(/<img\b[^>]*class="about-secondary-portrait"[^>]*>/g,'');
  return `<article class="revamp-page">${hero(text(l,'profile'),choose(l,['Tak Wing Yu (Tommy)','庾德榮（Tommy）','庾德荣（Tommy）']),text(l,'lede'))}<div class="revamp-actions">${link('./cv.html',text(l,'cv'),'primary-link')}${link('./contributions.html',text(l,'catalogueLink'),'secondary-link')}${link('./professional-learning.html',text(l,'talks'))}</div>${profile}${interestSection(l)}${idBlock(body,'professional-background')}${section('academic-profiles',text(l,'publications'),c.profileLinks)}${classBlock(body,'section','story-timeline')}${classBlock(body,'section','pilot-philosophy')}</article>`;
 }
 if(type==='contributions')return `<article class="revamp-page">${hero(text(l,'identity'),text(l,'catalogue'),text(l,'catalogueIntro'))}<div class="revamp-filters"><label>${text(l,'find')}<input type="search" data-contribution-search></label><label>${text(l,'filter')}<select data-contribution-area><option value="">${text(l,'all')}</option>${Object.entries(categories).map(([id,label])=>`<option value="${id}">${choose(l,label)}</option>`).join('')}</select></label><p data-contribution-count data-count-label="${text(l,'shown')}" role="status"></p></div><div class="revamp-catalogue">${contributions.map(r=>recordCard(r,l,{anchor:true})).join('')}</div><p>${text(l,'evidence')}</p></article>`;
 if(type==='professional-learning')return `<article class="revamp-page">${hero(text(l,'talks'),choose(l,['Learning, exchange and clinical perspective','學習、交流與臨床視角','学习、交流与临床视角']),choose(l,['Professional learning matters when it changes the questions I ask and the choices I make in teaching. Here are selected public examples.','專業學習的價值，在於如何改變我在教學中提出的問題及作出的選擇。以下是部分公開例子。','专业学习的价值在于它如何改变我在教学中提出的问题及作出的选择。以下是部分公开实例。']))}${section('learning-in-practice',choose(l,['Learning in practice','實務中的學習','实践中的学习']),cards(['clinical-background','icf','ai-workflows'],l))}${section('educator-exchange',text(l,'talks'),`<p>${choose(l,['Invited educator-development presentations, conference presentations and event attendance are distinct contributions. The speaking archive records roles and dates where documented.','受邀教育工作者發展演講、會議報告及出席活動屬不同參與形式；演講紀錄列出有文件支持的角色及日期。','受邀教育工作者发展演讲、会议报告及出席活动是不同的参与形式；演讲记录列出有资料支持的角色和日期。'])}</p><p>${link('./media.html#talks',text(l,'talks'))} · ${link('./publications.html',text(l,'publications'))}</p>`)}${section('reflection',text(l,'writing'),`<p>${text(l,'writingIntro')}</p>${link('./writing.html',text(l,'writing')+' →')}`)}</article>`;
 if(type==='cv')return `<article class="revamp-page revamp-cv">${hero(text(l,'cv'),choose(l,['Tak Wing Yu, PhD','庾德榮，博士','庾德荣，博士']),text(l,'appointment'))}<div class="revamp-actions"><button class="secondary-link" type="button" data-print-cv>${text(l,'print')}</button>${link('mailto:twyu@sfu.edu.hk','twyu@sfu.edu.hk')}</div>${section('education',text(l,'credentials'),c.education+`<p>${text(l,'award')}</p>`)}${c.background}${section('teaching-and-leadership',text(l,'teaching'),`<p>${text(l,'teachingIntro')}</p><ul>${subjects.map(s=>`<li>${choose(l,s)}</li>`).join('')}</ul>${link('./contributions.html',text(l,'catalogueLink'))}`)}${section('research',choose(l,['Research and funded collaboration','研究與獲資助的合作','研究与获资助的合作']),c.funding)}${section('publications',text(l,'publications'),`<ol class="revamp-citations">${c.citations.map(citation=>`<li><p class="publication-citation" lang="en">${citation}</p></li>`).join('')}</ol>`)}${section('talks',text(l,'talks'),link('./media.html#talks',text(l,'talks'))+' · '+link('./professional-learning.html',choose(l,['Professional learning','專業學習','专业学习'])))}${section('profiles',choose(l,['Academic profiles','學術檔案','学术档案']),c.profileLinks)}</article>`;
 if(type==='writing'){
  const collectionCards=Object.entries(collectionLabels).map(([id,[title,summary]])=>`<section class="revamp-card" id="collection-${id}"><h3>${choose(l,title)}</h3><p>${choose(l,summary)}</p><button type="button" data-writing-filter="${id}">${text(l,'browseTheme')}</button></section>`).join('');
  const legacyAnchors=[...new Set([...body.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]))].filter(id=>!id.startsWith('collection-')&&!['start-here','reading-start-title','archive'].includes(id));
  return `<article class="revamp-page">${hero(text(l,'writing'),text(l,'writing'),text(l,'writingIntro'))}${c.readingList}<section class="revamp-section"><div class="revamp-grid">${collectionCards}</div></section><section id="archive" class="revamp-section"><h2>${text(l,'archive')}</h2>${legacyAnchors.map(id=>`<span id="${esc(id)}" class="revamp-anchor" aria-hidden="true"></span>`).join('')}<div class="revamp-filters"><label>${text(l,'searchArticles')}<input data-writing-search type="search"></label><label>${text(l,'filter')}<select data-writing-area><option value="">${text(l,'allArticles')}</option>${Object.entries(collectionLabels).map(([id,[title]])=>`<option value="${id}">${choose(l,title)}</option>`).join('')}</select></label><p data-writing-count data-count-label="${text(l,'shown')}" role="status"></p></div><ol class="revamp-archive">${c.articles.map(p=>`<li data-writing-article data-collections="${p.collections.join(' ')}"><time datetime="${p.date}">${esc(p.dateLabel)}</time><h3>${link(p.href,p.title)}</h3></li>`).join('')}</ol></section><section class="revamp-section"><h2>${text(l,'follow')}</h2><p>${link('./feed.xml','RSS')} · ${link('./notes.html',text(l,'notes'))}</p></section></article>`;
 }
 if(['ai-literacy-check','reasoning-runner','clinical-readiness-lab'].includes(type)){
  body=body.replace(/href="\.\/resources\.html"/g,'href="./skills-lab.html"').replaceAll('Back to resources','Back to Skills Lab').replaceAll('返回資源','返回技能實驗室').replaceAll('返回资源','返回技能实验室');
  return type==='ai-literacy-check'?`<p class="revamp-return">${link('./skills-lab.html','← '+text(l,'openLab'))}</p>`+body:body;
 }
 if(type==='privacy')return publicPrivacy(l,c.analyticsEnabled);
 if(type==='media')return body.replace(/<h1>[^<]*<\/h1>/,`<h1>${text(l,'talks')}</h1>`);
 if(type==='contact'){
  const form=classBlock(body,'form','contact-form')||extractElement(body,'form',()=>true);if(!form)throw Error('Missing existing contact form');
  const details=classBlock(body,'div','contact-details-stack');
  return `<article class="revamp-page">${hero(text(l,'contact'),text(l,'collaboration'),text(l,'collaborationText'))}<nav class="revamp-section-nav" aria-label="${text(l,'contact')}">${link('#contact-form',choose(l,['Send an enquiry','提出查詢','发送咨询']))}${link('./publications.html',text(l,'publications'))}${link('./media.html#talks',text(l,'talks'))}</nav><section class="revamp-section"><h2>${choose(l,['Research, teaching and speaking','研究、教學及演講','研究、教学和演讲'])}</h2><p>${choose(l,['I welcome collaboration on clinical reasoning, assessment, simulation, VR integration and responsible AI use in health professions education.','歡迎就健康專業教育的臨床推理、評估、模擬教學、虛擬實境整合及負責任的人工智能運用討論合作。','欢迎就健康专业教育的临床推理、评估、模拟教学、虚拟现实整合及负责任的人工智能应用讨论合作。'])}</p></section><section class="revamp-section revamp-contact">${details}</section></article>`;
 }
 return body;
}
export function revampSearchIndex(index,l,localeRoot){
 const plain=s=>s.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g,' ').replace(/<style\b[^>]*>[\s\S]*?<\/style>/g,' ').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').replaceAll('&amp;','&').trim();
 const updated=index.map(entry=>{
  if(!/^\.\/[^/#?]+\.html$/.test(entry.href))return entry;
  const file=new URL(entry.href,'file://'+localeRoot+'/');if(!fs.existsSync(file))return entry;
  const html=fs.readFileSync(file,'utf8'),main=html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1];
  if(!main)return entry;
  return {...entry,title:html.match(/<title>(.*?)<\/title>/s)?.[1].split(' | ')[0]||entry.title,description:html.match(/<meta name="description" content="([^"]*)"/)?.[1]||entry.description,content:plain(main)};
 });
 for(const [page,key] of [['contributions','catalogue'],['professional-learning','talks'],['cv','cv']])if(!updated.some(e=>e.href===`./${page}.html`))updated.push({title:text(l,key),href:`./${page}.html`,description:text(l,key),category:text(l,key),content:page==='contributions'?contributions.map(r=>choose(l,r.title)+' '+choose(l,r.summary)).join(' '):text(l,'introduction')});
 for(const r of contributions)updated.push({title:choose(l,r.title),href:`./contributions.html#contribution-${r.id}`,description:choose(l,r.summary),category:choose(l,categories[r.category]),content:choose(l,r.title)+' '+choose(l,r.summary)+' '+choose(l,roles[r.role])});
 return updated;
}
export function applyActivityNavigation(root){
 const files=['goniometry/index.html','cardiorespiratory/index.html','typing-test/index.html',...['elbow','shoulder','shoulder-rotation','hip','knee','ankle'].map(x=>x+'-goniometry/index.html')];
 for(const file of files){const path=new URL(file,'file://'+root+'/');let html=fs.readFileSync(path,'utf8');html=html.replace(/href="\.\.\/resources\.html"/g,'href="../skills-lab.html"').replaceAll('Back to resources','Back to Skills Lab').replaceAll('返回資源','返回技能實驗室').replaceAll('返回资源','返回技能实验室');fs.writeFileSync(path,html);}
}
