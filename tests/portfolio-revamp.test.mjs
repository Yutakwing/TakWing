import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {contributions} from '../portfolio-revamp.mjs';
import {categories,roles,statuses} from '../portfolio-revamp-content.mjs';
const root=new URL('../',import.meta.url),read=file=>fs.readFileSync(new URL(file,root),'utf8');
test('public contribution records are complete in three languages and identify role/status',()=>{
 assert.equal(new Set(contributions.map(r=>r.id)).size,contributions.length);
 for(const r of contributions){for(const field of ['title','summary']){assert.equal(r[field].length,3);assert(r[field].every(s=>typeof s==='string'&&s.trim()));}assert(categories[r.category]);assert(roles[r.role]);assert(statuses[r.status]);assert(fs.existsSync(new URL(r.href.split('#')[0],root)));}
});
test('homepage, catalogue and writing remain discoverable in each language',()=>{
 for(const locale of ['','zh-hant/','zh-hans/']){
  const home=read(locale+'index.html');assert(home.includes('id="interests"'));assert.equal((home.match(/<nav class="top-nav"[\s\S]*?<\/nav>/)?.[0].match(/<li>/g)||[]).length,6);assert(home.includes('profile-tak-wing-yu-portrait.jpg'));assert(!home.includes('takwing-mascot.js'));
  const catalogue=read(locale+'contributions.html');assert.equal((catalogue.match(/data-contribution data-area=/g)||[]).length,contributions.length);
  assert(!fs.existsSync(new URL(locale+'cv.html',root)));
  assert(!read(locale+'publications.html').includes('awaiting verification'));
  const teaching=read(locale+'teaching.html');assert.equal((teaching.match(/class="revamp-grid revamp-flagship-grid"/g)||[]).length,2);assert(teaching.includes('id="leadership-impact"'));assert(teaching.includes('class="revamp-supporting"'));
  assert(read(locale+'professional-learning.html').includes('from-ai-principles-to-everyday-physiotherapy-reflections-from-taipei.html'));
  const writing=read(locale+'writing.html');assert.equal((writing.match(/data-writing-article /g)||[]).length,60);assert(writing.includes('data-writing-search'));
  assert(read(locale+'search-index.json').includes('./contributions.html#contribution-moderation'));
  assert(!read(locale+'search-index.json').includes('./cv.html'));
 }
});
test('retired access wording and malformed practice names do not reappear',()=>{
 for(const locale of ['','zh-hant/','zh-hans/'])for(const page of ['skills-lab','resources'])assert(!/Student Login|或登入學生帳戶|登录学生账户/.test(read(locale+page+'.html')));
 for(const locale of ['zh-hant/','zh-hans/']){const about=read(locale+'about.html');assert(!about.includes('background-timeline'));assert(!about.includes('about-credentials'));}
});
test('conference records agree and contact alias preserves enquiry context',()=>{
 for(const locale of ['','zh-hant/','zh-hans/']){const media=read(locale+'media.html');for(const id of ['25110','25113','25115'])assert(media.includes(id));assert(!media.includes('The formal talk title and topic are not yet recorded'));const alias=read(locale+'collaborate.html');assert(alias.includes('location.search+location.hash'));assert(read(locale+'contact.html').includes('data-contact-form'));}
});

test('private details stay out of public pages while compatibility aliases stay noindex',()=>{
 for(const locale of ['','zh-hant/','zh-hans/']){
  for(const file of ['index.html','about.html','teaching.html','contact.html','search-index.json','search-index-inline.js']){
   const body=read(locale+file);assert(!/Personal email:|OWNER CV|background-timeline|about-credentials/.test(body));
  }
  for(const alias of ['projects.html','ideas.html','mobility.html','collaborate.html']){
   assert(read(locale+alias).includes('<meta name="robots" content="noindex,follow"'));
   assert(!read(locale+'search-index.json').includes('./'+alias));
   assert(!read('sitemap.xml').includes('/'+locale+alias));
  }
  assert(!read(locale+'about.html').includes('href="./cv.html"'));
  assert(!read('sitemap.xml').includes('/TakWing/'+locale+'cv.html'));
  assert(read(locale+'contributions.html').includes('<h2 id="contribution-records-title">'));
 }
 assert(!read('zh-hant/publications.html').includes('| Tak Wing Yu</title>'));
 assert(!read('zh-hans/publications.html').includes('| Tak Wing Yu</title>'));
 assert(!read('zh-hans/index.html').includes('聖方濟各大學'));
 assert(!read('zh-hans/about.html').includes('聖方濟各大學'));
 assert(!read('zh-hans/posts/beyond-technology-community-healthcare-research-conference-2026.html').includes('聖方濟各大學'));
 assert(!read('zh-hans/posts/completing-my-phd-what-the-journey-taught-me-about-learning.html').includes('聖方濟各大學'));
 assert(!read('zh-hans/posts/cohort-2023-the-first-cohort-i-taught-at-sfu.html').includes('聖方濟各大學'));
 assert(!read('zh-hans/posts/cohort-2023-the-first-cohort-i-taught-at-sfu.html').includes('投影片'));
 assert(!read('zh-hans/posts/if-ai-can-do-it-for-us-what-do-students-still-need-to-learn.html').includes('计算机能代劳'));
 assert(read('zh-hans/posts/if-ai-can-do-it-for-us-what-do-students-still-need-to-learn.html').includes('计算器能代劳'));
});
