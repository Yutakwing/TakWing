// Current discovery contracts; historical snapshots no longer define today's archive.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {collections,writingMetadata,articleContents,freshnessMarkup} from '../writing-architecture.mjs';
const root=path.resolve(import.meta.dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
const count=fs.readdirSync(path.join(root,'posts')).filter(f=>f.endsWith('.html')).length;
let articles=0;
for(const locale of ['','zh-hant/','zh-hans/']){
 const files=fs.readdirSync(path.join(root,locale,'posts')).filter(f=>f.endsWith('.html'));
 assert.equal(files.length,count);
 assert.equal((read(locale+'feed.xml').match(/<item>/g)||[]).length,count);
 const writing=read(locale+'writing.html');
 for(const collection of collections)assert(writing.includes('id="collection-'+collection.id+'"'));
 const index=JSON.parse(read(locale+'search-index.json'));
 for(const file of files){
  const html=read(locale+'posts/'+file);
  assert.equal(index.filter(e=>e.href==='./posts/'+file).length,1);
  assert(html.includes('class="article-collections"'));assert(html.includes('class="continue-exploring"'));
  const ids=[...html.matchAll(/\bid=["']([^"']+)["']/g)].map(m=>m[1]);assert.equal(ids.length,new Set(ids).size);
  for(const match of html.matchAll(/href="#(section-[^"]+)"/g))assert(ids.includes(match[1]));
  assert(html.includes('https://yutakwing.github.io/TakWing/'+locale+'posts/'+file));articles++;
 }
}
const fixture='<div id="section-repeat"></div><h2>Repeat</h2><h2 id="kept">Fixed</h2><h2>Repeat</h2><h2>Fourth</h2><h2>References</h2>';
const result=articleContents(fixture);assert(result.toc);assert.deepEqual(result.headings.map(h=>h.id),['section-repeat-2','kept','section-repeat-3','section-fourth']);assert.equal(articleContents(fixture,{shortNote:true}).toc,'');assert.equal(articleContents('<h2>A</h2><h2>B</h2><h2>C</h2><h2>References</h2>').toc,'');assert.equal(articleContents(result.html).html,result.html);
assert.equal(freshnessMarkup({}),'');assert.match(freshnessMarkup({sourceReviewDate:'2026-09-17',editorialUpdated:'2026-09-18'}),/Sources reviewed/);assert.throws(()=>freshnessMarkup({sourceReviewDate:'2026-02-30'}));

assert.equal(Object.keys(writingMetadata).length,count);
console.log('PASS current Writing contracts:',articles,'article routes and TOC/date edge cases');
