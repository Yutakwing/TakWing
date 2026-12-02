import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {talks,unverifiedTalks,academicCv,educatorResources} from '../academic-profile.mjs';
const root=path.resolve(import.meta.dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
assert.equal(academicCv.href,'about.html#professional-background');
assert.equal(talks.length,4);assert(talks.every(t=>t.source));
assert(unverifiedTalks.every(t=>t.verification.startsWith('VERIFICATION REQUIRED')));
assert(educatorResources.filter(r=>r.href).every(r=>fs.existsSync(path.join(root,r.href))));
for(const locale of ['','zh-hant/','zh-hans/']){
 const about=read(locale+'about.html');assert(about.includes('id="professional-background"'));
 assert(!about.includes('tak-wing-yu-public-cv.pdf'));
 assert(read(locale+'media.html').includes('id="talks"'));
 for(const name of fs.readdirSync(path.join(root,locale,'posts'))){
  if(!name.endsWith('.html'))continue;
  const html=read(locale+'posts/'+name);
  const schemas=[...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m=>JSON.parse(m[1]));
  const breadcrumb=schemas.find(s=>s['@type']==='BreadcrumbList');
  assert(breadcrumb);assert.deepEqual(breadcrumb.itemListElement.map(x=>x.position),[1,2,3]);
  assert.equal(breadcrumb.itemListElement[2].item,'https://yutakwing.github.io/TakWing/'+locale+'posts/'+name);
 }
}
console.log('PASS current academic profile, verified talks, public background and breadcrumb contracts');
