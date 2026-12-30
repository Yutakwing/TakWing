import {hkpaLearning} from './hkpa-2026-content.mjs';
import {expoProfessionalLearning} from './cuhk-expo-2026-content.mjs';
import {conceptProvenance,words,credentials,pillars,academicHighlights,careerTimeline,researchDirections,researchProgrammes,doctoralResearch,readingPaths,hrcLearning,skillsLearningGuide,collaborationCopy} from './portfolio-2027.mjs';
import {leadershipMarkup,serviceMarkup,developingResearch} from './leadership-profile.mjs';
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
const cards=(ids,l,compact=false,gridClass='revamp-grid')=>`<div class="${gridClass}">${ids.map(id=>{const r=contributions.find(r=>r.id===id);if(!r)throw Error(id);return recordCard(r,l,{compact})}).join('')}</div>`;
function interestSection(l){return section('interests',text(l,'interests'),`<div class="revamp-interest-grid">${interests.map(([title,summary,href])=>`<article><h3>${link(href,choose(l,title))}</h3><p>${esc(choose(l,summary))}</p></article>`).join('')}</div>`);}
const actions=l=>`<div class="revamp-actions">${link('./teaching.html',text(l,'teaching'),'primary-link')}${link('./research.html',choose(l,words.research),'secondary-link')}</div>`;
export function revampMeta(l,type,title,description){
 const titles={home:[choose(l,['Tak Wing Yu (Tommy) | Physiotherapy Educator & Researcher','庾德榮｜物理治療教育與研究','庾德荣｜物理治疗教育与研究']),text(l,'lede')+' '+text(l,'introduction')],teaching:[text(l,'teaching'),text(l,'teachingIntro')],research:[choose(l,['Research & scholarship','研究與學術工作','研究与学术工作']),text(l,'researchIntro')],resources:[text(l,'resources'),text(l,'resourceIntro')],contributions:[text(l,'catalogue'),text(l,'catalogueIntro')],'professional-learning':[choose(l,['Professional learning & exchange','專業學習與交流','专业学习与交流']),choose(l,['How professional learning, clinical experience and scholarly exchange inform my teaching.','專業學習、臨床經驗及學術交流如何支持我的教學。','专业学习、临床经验和学术交流如何支持我的教学。'])],writing:[text(l,'writing'),text(l,'writingIntro')],media:[text(l,'talks'),choose(l,['Invited presentations, conference contributions and professional exchange.','受邀演講、會議報告及專業交流。','受邀演讲、会议报告和专业交流。'])],contact:[text(l,'contact'),text(l,'collaborationText')],};
 if(type==='privacy')return [choose(l,privacyTitle),choose(l,privacySummary)];
 return titles[type]?[titles[type][0]+(type==='home'?'':' | '+choose(l,['Tak Wing Yu','庾德榮','庾德荣'])),titles[type][1]]:[title,description];
}
export function navLabel(l,key,fallback){return key==='about'?text(l,'profile'):key==='teaching'?text(l,'teaching'):key==='collaborate'||key==='contact'?text(l,'contact'):fallback;}
export function revampBody({localeKey:l,pageType:type,body,post,context:c}){
 if(post)return body;
 const root=l==='en'?'.':'..';
 if(type==='home'){
  const recent=c.articles.filter(a=>!a.href.includes('beyond-technology-community-healthcare-research-conference-2026')&&!a.href.includes('completing-my-phd-what-the-journey-taught-me-about-learning')).slice(0,3);
  return `<article class="revamp-page revamp-home"><section class="revamp-hero"><div><p class="eyebrow">${choose(l,words.identity)}</p><h1>${choose(l,['Dr Tak Wing Yu','庾德榮博士','庾德荣博士'])}</h1><p class="revamp-appointment">${text(l,'appointment')}</p><h2>${text(l,'headline')}</h2><p class="revamp-lede">${choose(l,words.intro)}</p><p>${choose(l,words.detail)}</p>${actions(l)}<p class="academic-secondary">${link('./publications.html',text(l,'publications'))} · ${link('./media.html#talks',text(l,'talks'))} · ${link('./contact.html',text(l,'contact'))}</p></div><figure><img src="${root}/assets/profile-tak-wing-yu-portrait.jpg" width="900" height="1200" alt="${text(l,'portrait')}" fetchpriority="high" decoding="async"></figure></section>
  ${credentials(l)}<span id="interests" class="revamp-anchor"></span>${pillars(l)}${academicHighlights(l,root)}
  ${section('recent-publications',text(l,'publications'),`<ul class="revamp-publications">${c.publications.slice(0,3).map(p=>`<li><span>${esc(String(p.year))}</span><a href="${esc(p.journalUrl||p.url)}" lang="en">${esc(p.title)}</a><small lang="en">${esc(p.journal)}</small></li>`).join('')}</ul><p>${link('./publications.html',text(l,'publications')+' →')}</p>`)}
  ${section('recent-writing',text(l,'latest'),`<div class="revamp-grid">${recent.map(p=>`<article class="revamp-card"><time datetime="${p.date}">${esc(p.dateLabel)}</time><h3>${link(p.href,p.title)}</h3><p>${esc(p.summary)}</p></article>`).join('')}</div><p>${link('./writing.html',text(l,'writing')+' →')}</p>`)}
  ${section('visitor-paths',text(l,'starting'),`<ul class="academic-resource-links">${[
   ['./resources.html',['For educators · teaching resources','教育工作者 · 教學資源','教育工作者 · 教学资源']],
   ['./research.html',['For researchers · projects and scholarship','研究員 · 項目與學術工作','研究员 · 项目与学术工作']],
   ['./skills-lab.html',['For students · public practice activities','學生 · 公開練習活動','学生 · 公开练习活动']]
  ].map(([url,label])=>`<li>${link(url,choose(l,label))}</li>`).join('')}</ul>`)}
  ${section('collaboration',text(l,'collaboration'),`<p>${text(l,'collaborationText')}</p>${link('./contact.html',text(l,'contact')+' →','primary-link')}`)}</article>`;
 }
 if(type==='teaching')return `<article class="revamp-page">${hero(text(l,'identity'),text(l,'teaching'),text(l,'teachingIntro'))}<nav class="revamp-section-nav" aria-label="${text(l,'teaching')}">${[['subjects',text(l,'subjects')],['teaching-in-practice',text(l,'flagshipDesigns')],['leadership-impact',text(l,'leadership')],['educator-tools',text(l,'resources')]].map(([id,label])=>link('#'+id,label)).join('')}</nav>
 ${section('subjects',text(l,'subjects'),`<ul class="revamp-chips">${subjects.map(s=>`<li>${choose(l,s)}</li>`).join('')}</ul>`)}
 ${section('teaching-approach',text(l,'approach'),`<p>${text(l,'approachText')}</p>`)}
 ${leadershipMarkup(l)}
 ${section('teaching-in-practice',text(l,'flagshipDesigns'),`<div id="movement-assessment">${cards(['movement','physiology'],l,false,'revamp-grid revamp-flagship-grid')}</div><div id="simulation-learning">${cards(['communication','acupuncture'],l,false,'revamp-grid revamp-flagship-grid')}</div>`)}
 ${section('technology-learning',text(l,'supportingPractice'),`<details class="revamp-supporting"><summary>${choose(l,['Show 6 further teaching activities, quizzes and digital tools','展開其餘 6 項教學實務、測驗及數碼工具','展开其余 6 项教学实践、测验与数字工具'])}</summary>${cards(['quizzes','cardio','clinical-education','support','technology','ai-workflows'],l)}</details>`)}
 ${section('teaching-reflection',choose(l,['Reflect, evaluate and refine','反思、評估與改進','反思、评估与改进']),`<p>${text(l,'evidence')}</p>${link('./writing.html',text(l,'writing')+' →')}`)}
 ${section('educator-tools',text(l,'resources'),`<p>${text(l,'worksheetDescription')}</p><div class="revamp-actions">${link('./simulation-debrief-guide.html',text(l,'worksheet'),'primary-link')}${link('./skills-lab.html',text(l,'openLab'),'secondary-link')}${link('./resources.html',text(l,'resources'))}</div>`)}</article>`;
 if(type==='resources')return `<article class="revamp-page">${hero(text(l,'resources'),text(l,'resources'),text(l,'resourceIntro'))}${section('educator-tools',text(l,'worksheet'),`<p>${text(l,'worksheetDescription')}</p>${link('./simulation-debrief-guide.html',text(l,'worksheet'),'primary-link')}`)}${section('design-guidance',choose(l,['Teaching design guidance','教學設計指引','教学设计指导']),cards(['movement','quizzes','acupuncture'],l,true))}${section('public-practice',text(l,'openLab'),`<p>${text(l,'noAccount')}</p>${link('./skills-lab.html',text(l,'openLab'),'primary-link')}`)}${section('continue-learning',choose(l,['Continue exploring','繼續探索','继续探索']),`<p>${link('./teaching.html',text(l,'teaching'))} · ${link('./notes.html',text(l,'notes'))} · ${link('./professional-learning.html',text(l,'talks'))}</p>`)}</article>`;
 if(type==='research'){
  if(!body.includes('project-case-studies'))return body;
  const evidence=idBlock(body,'implementation-evidence'),funding=idBlock(body,'funded-education');
  let cases=classBlock(body,'div','project-case-studies');
  for(const project of c.projects){const start=cases.indexOf(`id="${project.id}"`);if(start<0)throw Error(`Missing project ${project.id}`);const end=cases.indexOf('</div></header>',start);if(end<0)throw Error(`Missing project header content ${project.id}`);cases=cases.slice(0,end)+`<p class="revamp-role"><strong>${text(l,'role')}:</strong> ${esc(project.role)}</p>`+cases.slice(end);}
  const implementation=idBlock(body,'implementation-evidence');
  const grouped=researchProgrammes.map(p=>`<section class="revamp-section" id="programme-${p.id}"><h2>${choose(l,p.title)}</h2><div class="project-case-studies">${p.projects.map(id=>idBlock(cases,id).replace(/<(\/?)h([23])\b/g,(_,end,n)=>`<${end}h${Number(n)+1}`)).join('')}</div>${p.extras.map(id=>extractElement(implementation,'article',t=>t.includes(`id="${id}"`))).join('')}${p.id==='curriculum-quality'?`<p>${link('./teaching.html#leadership-impact',choose(l,['Assessment moderation and curriculum development','評估審核與課程發展','评估审核与课程发展']))} · ${link('./posts/beyond-a-score-what-content-mastery-quizzes-make-visible.html',choose(l,['Content-mastery quizzes','內容掌握小測','内容掌握小测']))}</p>`:''}</section>`).join('');
  return `<article class="revamp-page">${hero(choose(l,words.research),choose(l,['Research','研究','研究']),text(l,'researchIntro'))}<div class="revamp-actions">${link('./publications.html',text(l,'publications'),'primary-link')}${link('./media.html#talks',text(l,'talks'),'secondary-link')}${link('#funded-education',choose(l,['Funded projects','獲資助項目','获资助项目']))}</div>${researchDirections(l)}${doctoralResearch(l)}${funding}<span id="implementation-evidence" class="revamp-anchor"></span><span id="acupuncture-implementation" class="revamp-anchor"></span><span id="case-studies" class="revamp-anchor"></span>${grouped}${developingResearch(l)}${conceptProvenance(l,c.articles)}<p>${link('./contributions.html',text(l,'catalogueLink')+' →')}</p></article>`;

 }
 if(type==='about'){
  const profile=classBlock(body,'section','merged-about-profile').replace(/<img\b[^>]*class="about-secondary-portrait"[^>]*>/g,'');
  return `<article class="revamp-page">${hero(text(l,'profile'),choose(l,['Tak Wing Yu (Tommy)','庾德榮（Tommy）','庾德荣（Tommy）']),text(l,'lede'))}<div class="revamp-actions">${link('./contributions.html',text(l,'catalogueLink'),'secondary-link')}${link('./professional-learning.html',text(l,'talks'))}</div>${profile}${careerTimeline(l)}${serviceMarkup(l)}${interestSection(l)}${section('academic-profiles',choose(l,['Academic profiles','學術檔案','学术档案']),c.profileLinks)}${classBlock(body,'section','pilot-philosophy')}</article>`;
 }
 if(type==='contributions')return `<article class="revamp-page">${hero(text(l,'identity'),text(l,'catalogue'),text(l,'catalogueIntro'))}<div class="revamp-filters"><label>${text(l,'find')}<input type="search" data-contribution-search></label><label>${text(l,'filter')}<select data-contribution-area><option value="">${text(l,'all')}</option>${Object.entries(categories).map(([id,label])=>`<option value="${id}">${choose(l,label)}</option>`).join('')}</select></label><p data-contribution-count data-count-label="${text(l,'shown')}" role="status"></p></div><section class="revamp-section" aria-labelledby="contribution-records-title"><h2 id="contribution-records-title">${choose(l,['Contribution records','貢獻紀錄','贡献记录'])}</h2><div class="revamp-catalogue">${contributions.map(r=>recordCard(r,l,{anchor:true})).join('')}</div></section><p>${text(l,'evidence')}</p></article>`;
 if(type==='professional-learning')return `<article class="revamp-page">${hero(text(l,'talks'),choose(l,['Learning, exchange and clinical perspective','學習、交流與臨床視角','学习、交流与临床视角']),choose(l,['Professional learning matters when it changes the questions I ask and the choices I make in teaching. Here are selected public examples.','專業學習的價值，在於如何改變我在教學中提出的問題及作出的選擇。以下是部分公開例子。','专业学习的价值在于它如何改变我在教学中提出的问题及作出的选择。以下是部分公开实例。']))}${expoProfessionalLearning(l)}${hkpaLearning(l)}${section('learning-in-practice',choose(l,['Learning in practice','實務中的學習','实践中的学习']),cards(['clinical-background','world-ai-summit','icf','ai-workflows'],l,false,'revamp-grid revamp-flagship-grid'))}${hrcLearning(l)}${section('educator-exchange',text(l,'talks'),`<p>${choose(l,['Explore invited talks, conference presentations and reflections from professional events.','瀏覽受邀演講、會議報告及專業活動的反思。','浏览受邀演讲、会议报告及专业活动的反思。'])}</p><p>${link('./media.html#talks',text(l,'talks'))} · ${link('./publications.html',text(l,'publications'))}</p>`)}${section('reflection',text(l,'writing'),`<p>${text(l,'writingIntro')}</p>${link('./writing.html',text(l,'writing')+' →')}`)}</article>`;
 if(type==='writing'){
  const collectionCards=Object.entries(collectionLabels).map(([id,[title,summary]])=>`<section class="revamp-card" id="collection-${id}"><h3>${choose(l,title)}</h3><p>${choose(l,summary)}</p><button type="button" data-writing-filter="${id}">${text(l,'browseTheme')}</button></section>`).join('');
  const legacyAnchors=[...new Set([...body.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]))].filter(id=>!id.startsWith('collection-')&&!['start-here','reading-start-title','archive'].includes(id));
  return `<article class="revamp-page">${hero(text(l,'writing'),text(l,'writing'),text(l,'writingIntro'))}${readingPaths(l,c.articles)}<section class="revamp-section" id="writing-themes"><h2>${choose(l,['Browse by theme','按主題瀏覽','按主题浏览'])}</h2><div class="revamp-grid writing-theme-grid">${collectionCards}</div></section><section id="archive" class="revamp-section"><h2>${text(l,'archive')}</h2>${legacyAnchors.map(id=>`<span id="${esc(id)}" class="revamp-anchor" aria-hidden="true"></span>`).join('')}<div class="revamp-filters"><label>${text(l,'searchArticles')}<input data-writing-search type="search"></label><label>${text(l,'filter')}<select data-writing-area><option value="">${text(l,'allArticles')}</option>${Object.entries(collectionLabels).map(([id,[title]])=>`<option value="${id}">${choose(l,title)}</option>`).join('')}</select></label><p data-writing-count data-count-label="${text(l,'shown')}" role="status"></p></div><ol class="revamp-archive">${c.articles.map(p=>`<li data-writing-article data-collections="${p.collections.join(' ')}"><time datetime="${p.date}">${esc(p.dateLabel)}</time><h3>${link(p.href,p.title)}</h3></li>`).join('')}</ol></section></article>`;
 }
 if(['ai-literacy-check','reasoning-runner','clinical-readiness-lab'].includes(type)){
  body=body.replace(/href="\.\/resources\.html"/g,'href="./skills-lab.html"').replaceAll('Back to resources','Back to Skills Lab').replaceAll('返回資源','返回技能實驗室').replaceAll('返回资源','返回技能实验室');
  return type==='ai-literacy-check'?`<p class="revamp-return">${link('./skills-lab.html','← '+text(l,'openLab'))}</p>`+body:body;
 }
 if(type==='privacy')return publicPrivacy(l,c.analyticsEnabled);
 if(type==='skills-lab')return body.replace('<nav class="skills-category-nav"',skillsLearningGuide(l)+'<nav class="skills-category-nav"');
 if(type==='media')return body.replace(/<section class="section-block media-teaching"[\s\S]*?<\/section>\s*/,'').replace(/<h1>[^<]*<\/h1>/,`<h1>${text(l,'talks')}</h1>`);
 if(type==='contact'){
  const form=classBlock(body,'form','contact-form')||extractElement(body,'form',()=>true);if(!form)throw Error('Missing existing contact form');
  const details=classBlock(body,'div','contact-details-stack');
  return `<article class="revamp-page">${hero(text(l,'contact'),text(l,'collaboration'),text(l,'collaborationText'))}<nav class="revamp-section-nav" aria-label="${text(l,'contact')}">${link('#contact-form',choose(l,['Send an enquiry','提出查詢','发送咨询']))}${link('./publications.html',text(l,'publications'))}${link('./media.html#talks',text(l,'talks'))}</nav><section class="revamp-section"><h2>${choose(l,['Research, teaching and speaking','研究、教學及演講','研究、教学和演讲'])}</h2><p>${choose(l,collaborationCopy)}</p></section><section class="revamp-section revamp-contact">${details}</section></article>`;
 }
 return body;
}
export function revampSearchIndex(index,l,localeRoot){
 const plain=s=>s.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g,' ').replace(/<style\b[^>]*>[\s\S]*?<\/style>/g,' ').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').replaceAll('&amp;','&').trim();
 const updated=index.filter(entry=>!/(?:^|\/)(?:collaborate|projects|ideas|mobility)\.html(?:$|[?#])/.test(entry.href)).map(entry=>{
  if(!/^\.\/[^/#?]+\.html$/.test(entry.href))return entry;
  const file=new URL(entry.href,'file://'+localeRoot+'/');if(!fs.existsSync(file))return entry;
  const html=fs.readFileSync(file,'utf8'),main=html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1];
  if(!main)return entry;
  return {...entry,title:html.match(/<title>(.*?)<\/title>/s)?.[1].split(' | ')[0]||entry.title,description:html.match(/<meta name="description" content="([^"]*)"/)?.[1]||entry.description,content:plain(main)};
 });
 const catalogue=updated.find(entry=>entry.href==='./contributions.html');
 if(catalogue) catalogue.content=contributions.map(r=>choose(l,r.title)+' '+choose(l,r.summary)).join(' ');
 for(const [page,key] of [['contributions','catalogue'],['professional-learning','talks']])if(!updated.some(e=>e.href===`./${page}.html`))updated.push({title:text(l,key),href:`./${page}.html`,description:text(l,key),category:text(l,key),content:page==='contributions'?contributions.map(r=>choose(l,r.title)+' '+choose(l,r.summary)).join(' '):text(l,'introduction')});
 for(const r of contributions)updated.push({title:choose(l,r.title),href:`./contributions.html#contribution-${r.id}`,description:choose(l,r.summary),category:choose(l,categories[r.category]),content:choose(l,r.title)+' '+choose(l,r.summary)+' '+choose(l,roles[r.role])});
 return updated;
}
export function applyActivityNavigation(root){
 const files=['goniometry/index.html','cardiorespiratory/index.html','typing-test/index.html',...['elbow','shoulder','shoulder-rotation','hip','knee','ankle'].map(x=>x+'-goniometry/index.html')];
 for(const file of files){const path=new URL(file,'file://'+root+'/');let html=fs.readFileSync(path,'utf8');html=html.replace(/href="\.\.\/resources\.html"/g,'href="../skills-lab.html"').replaceAll('Back to resources','Back to Skills Lab').replaceAll('返回資源','返回技能實驗室').replaceAll('返回资源','返回技能实验室');fs.writeFileSync(path,html);}
}
