import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {researchProgrammes,readingPathways} from '../portfolio-2027.mjs';
import {leadershipCases} from '../leadership-profile.mjs';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const locales=['','zh-hant/','zh-hans/'];
test('homepage distinguishes stable highlights, recent writing and academic pillars',()=>{
 for(const l of locales){const h=read(l+'index.html');const sections=['featured-work','academic-highlights','recent-publications','recent-writing','visitor-paths','collaboration'];let last=-1;for(const id of sections){const i=h.indexOf(`id="${id}"`);assert(i>last,id);last=i;}const recent=h.slice(h.indexOf('id="recent-writing"'),h.indexOf('id="visitor-paths"'));assert.equal((recent.match(/<time /g)||[]).length,3);const dates=[...recent.matchAll(/<time datetime="([^"]+)"/g)].map(m=>m[1]);assert.deepEqual(dates,[...dates].sort().reverse());assert(recent.includes('when-simpler-technology-can-be-better-education-hkpa-2026.html'));assert(h.includes('Co-Investigator')||h.includes('共同研究'));assert(!h.includes('/cv.html'));}
});
test('research grouping retains every existing project and its permalink',()=>{
 const expected=['vr-acupuncture','ai-literacy','reasoning-chatbot','physiology-vr','simulation-role-rotation','ai-ospe-tracking','badminton-body-tracking'];assert.deepEqual(researchProgrammes.flatMap(p=>p.projects).sort(),expected.sort());
 for(const l of locales){const h=read(l+'research.html');for(const id of expected)assert.equal((h.match(new RegExp(`id="${id}"`,'g'))||[]).length,1,id);for(const p of researchProgrammes)assert(h.includes('id="programme-'+p.id+'"'));for(const header of h.matchAll(/<header>[\s\S]*?<\/header>/g)){if(!header[0].includes('revamp-role'))continue;assert(header[0].indexOf('revamp-role')<header[0].indexOf('</div>'),'Contribution stays within the project text column');}assert(h.includes('10566/25040'));assert(h.includes('IDG250204'));assert(h.includes('IDG250202'));}
});
test('leadership accounts identify evaluation gaps rather than invent impact or rank',()=>{
 assert.equal(leadershipCases.length,3);for(const l of locales){const h=read(l+'teaching.html');assert(h.indexOf('id="leadership-impact"')<h.indexOf('id="teaching-in-practice"'));for(const c of leadershipCases)assert(h.includes(`id="${c.id}"`));assert(!/Assistant Professor|Senior Fellow|SFHEA awarded/.test(h));}
});
test('PhD social preview uses the professional portrait and leaves altered gowns labelled',()=>{
 for(const l of locales){const h=read(l+'posts/completing-my-phd-what-the-journey-taught-me-about-learning.html');assert.match(h,/<meta property="og:image" content="[^"]*social-preview-portrait-20261126.jpg"/);assert.match(h,/<meta name="twitter:image" content="[^"]*social-preview-portrait-20261126.jpg"/);assert(h.includes('phd-completion-hong-kong-2026.jpeg'));assert(/illustrat|合成|修改|修飾|修饰|加工/.test(h));}
});
test('publications distinguish thesis and journal authorship; existing media remain available',()=>{
 for(const l of locales){const h=read(l+'publications.html');assert(h.includes('id="doctoral-research"'));assert(h.includes('Co-author')||h.includes('共同作者'));assert(h.includes('52925'));const media=read(l+'media.html');assert(!media.includes('Materials being curated'));assert(media.includes('youtube-nocookie.com/embed/'));assert(media.includes('hrc-report')||media.includes('Human-Centred Future'));}
});
test('curated pathways reference existing three-language archive records',()=>{
 for(const l of locales){const h=read(l+'writing.html');assert(h.includes('id="reading-pathways"'));const main=h.split('<main')[1].split('</main>')[0];assert(!main.includes('href="./feed.xml"'));assert(!main.includes('href="./notes.html"'));assert.equal((h.match(/data-writing-article /g)||[]).length,61);assert.equal(read(l+'skills-lab.html').includes('id="practice-guidance"'),true);assert(!read(l+'skills-lab.html').includes('Student Login'));}assert.equal(readingPathways.length,4);
});
