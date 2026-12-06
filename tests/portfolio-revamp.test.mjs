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
  const writing=read(locale+'writing.html');assert.equal((writing.match(/data-writing-article /g)||[]).length,56);assert(writing.includes('data-writing-search'));
  assert(read(locale+'search-index.json').includes('./contributions.html#contribution-moderation'));
 }
});
test('retired access wording and malformed practice names do not reappear',()=>{
 for(const locale of ['','zh-hant/','zh-hans/'])for(const page of ['skills-lab','resources'])assert(!/Student Login|或登入學生帳戶|登录学生账户/.test(read(locale+page+'.html')));
 for(const locale of ['zh-hant/','zh-hans/']){const about=read(locale+'about.html');assert(!about.includes('background-timeline'));assert(!about.includes('about-credentials'));}
});
test('conference records agree and contact alias preserves enquiry context',()=>{
 for(const locale of ['','zh-hant/','zh-hans/']){const media=read(locale+'media.html');for(const id of ['25110','25113','25115'])assert(media.includes(id));assert(!media.includes('The formal talk title and topic are not yet recorded'));const alias=read(locale+'collaborate.html');assert(alias.includes('location.search+location.hash'));assert(read(locale+'contact.html').includes('data-contact-form'));}
});

test('personal CV routes and private details stay out of public pages and discovery',()=>{
 for(const locale of ['','zh-hant/','zh-hans/']){
  for(const file of ['index.html','about.html','teaching.html','contact.html','search-index.json','search-index-inline.js']){
   const body=read(locale+file);assert(!/href=["'][^"']*cv\.html/.test(body));assert(!/Public academic CV|Print CV|OWNER CV|Personal email:|background-timeline|about-credentials/.test(body));
  }
  assert(!read(locale+'search-index.json').includes('./cv.html'));
 }
 assert(!read('sitemap.xml').includes('/cv.html'));
});
