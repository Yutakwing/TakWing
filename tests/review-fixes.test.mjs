import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import {fileURLToPath} from "node:url";
import {translateEditorial, normaliseEditorialLanguages} from "../editorial-localisation.mjs";
import {freshnessMarkup} from "../writing-architecture.mjs";
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const read=p=>fs.readFileSync(path.join(root,p),"utf8");
test("Chinese wrappers and accessible names localise without retagging English citations",()=>{
  const input='<section lang="en"><h2>Continue exploring</h2><nav aria-label="Writing collections"></nav></section><p lang="en">English paper title</p>';
  const output=normaliseEditorialLanguages(translateEditorial(input,"zh-hant"),"zh-hant");
  assert.match(output,/<section lang="zh-Hant">/);
  assert.match(output,/aria-label="文章文集"/);
  assert.match(output,/<p lang="en">English paper title/);
  assert.match(normaliseEditorialLanguages('<section lang="en"><p>Original paper</p><span lang="zh-Hant">中文摘要</span></section>',"zh-hant"),/<section lang="en">/);
});
test("freshness dates use the article language",()=>{
  assert.match(freshnessMarkup({sourceReviewDate:"2026-10-19"},"zh-hant"),/2026年10月19日/);
  assert.match(freshnessMarkup({sourceReviewDate:"2026-10-19"}),/19 Oct 2026/);
});
test("all three generated locales retain posts, lazy search and privacy continuity",()=>{
 const locales=["","zh-hant/","zh-hans/"],count=fs.readdirSync(path.join(root,"posts")).filter(f=>f.endsWith(".html")).length;
 for(const locale of locales){
  assert.equal(fs.readdirSync(path.join(root,locale,"posts")).filter(f=>f.endsWith(".html")).length,count);
  assert.equal((read(locale+"feed.xml").match(/<item>/g)||[]).length,count);
  assert(!/<script[^>]+src="[^"]*search-index-inline/.test(read(locale+"index.html")));
  assert(read(locale+"student/privacy.html").includes('href="../skills-lab.html"'));
  assert(read(locale+"skills-lab.html").includes(locale?'href="../'+locale+'student/privacy.html"':'href="./student/privacy.html"'));
 }
});
test("sitemap and English-only hub identify actual available pages",()=>{
 for(const route of ["contact.html","zh-hant/contact.html","zh-hans/contact.html","cardiorespiratory/breath-sounds/index.html"]) assert(read("sitemap.xml").includes("/TakWing/"+route));
 assert(!/hreflang="zh-Han[st]"/.test(read("cardiorespiratory/index.html")));
});
test("student shells restrict scripts and expose privacy without inline executable JS",()=>{
 for(const page of ["login","dashboard"]){
  const html=read("student/"+page+"/index.html");
  assert(html.includes('http-equiv="Content-Security-Policy"'));
  assert(html.includes("script-src 'self'"));
  assert(!/<script\s*>/.test(html));
  assert(html.includes('href="../privacy.html"'));
 }
});
test("build audit rejects project-root mistakes and watches translation sources",()=>{
 assert(read(".codex-review/site-audit.mjs").includes('Root-relative URL outside project base'));
 const workflow=read(".github/workflows/regenerate-site.yml");
 assert(workflow.includes('data/*.json'));assert(workflow.includes('article-sources/*.md'));
});
test("copyable publication citations preserve the source author names in every language",()=>{
 const citations=html=>[...html.matchAll(/data-citation="([^"]+)"/g)].map(m=>m[1]);
 const english=citations(read('publications.html'));assert(english.length>0);
 for(const locale of ['zh-hant/','zh-hans/'])assert.deepEqual(citations(read(locale+'publications.html')),english);
});
test("Chinese article bridges are translated and declare their locale",()=>{
 for(const [locale,lang] of [['zh-hant','zh-Hant'],['zh-hans','zh-Hans']]){
  let bridges=0;
  for(const name of fs.readdirSync(path.join(root,locale,'posts')).filter(n=>n.endsWith('.html'))){
   const html=read(locale+'/posts/'+name);
   for(const [section] of html.matchAll(/<section class="writing-connection"[\s\S]*?<\/section>/g)){
    bridges++;assert(section.includes('lang="'+lang+'"'));
    for(const [,paragraph] of section.matchAll(/<p>([\s\S]*?)<\/p>/g))assert(/[\u3400-\u9fff]/.test(paragraph),name);
   }
  }
  assert(bridges>0);
 }
});
