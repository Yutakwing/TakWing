import fs from 'node:fs';
import path from 'node:path';
// Public games have no account dependency. Retired account URLs lead to the hub.
export function publishPublicGames(root) {
 const walk=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.name.startsWith('.')||['node_modules','cloudflare'].includes(e.name)?[]:e.isDirectory()?walk(path.join(d,e.name)):[path.join(d,e.name)]);
 for(const file of walk(root).filter(f=>f.endsWith('.html'))){
  let html=fs.readFileSync(file,'utf8');
  html=html.replace(/<script\b[^>]*src="[^"]*student\/assets\/(?:auth|progress-client|login|dashboard|zapier-skills-tutor)\.js[^>]*><\/script>/g,'');
  html=html.replace(/<a\b[^>]*href="[^"]*student\/login\/[^>]*>[\s\S]*?<\/a>/g,'');
  html=html.replace(/<p class="student-access">[\s\S]*?<\/p>/g,'');
  html=html.replace(/<div class="skills-access">[\s\S]*?<\/div>/g,'');
  html=html.replace(/href="[^"\s]*student\/dashboard\/(?:index\.html)?(?:\?[^"\s]*)?"/g,()=>`href="${path.relative(path.dirname(file),path.join(root,'skills-lab.html')).split(path.sep).join('/')}"`);
  html=html.replace(/\?tracked=1(?:&amp;|&)?/g,'?').replace(/&amp;tracked=1|&tracked=1/g,'');
  html=html.replace(/<style>\[data-tracked-session\],\.tracked-only\{display:none!important\}<\/style>/g,'');
  if(html.includes('data-tracked-session')||html.includes('tracked-only'))html=html.replace('</head>','<style>[data-tracked-session],.tracked-only{display:none!important}</style></head>');
  if(/student\/(login|dashboard)\/index\.html$/.test(file.replaceAll(path.sep,'/'))){
   const target=path.relative(path.dirname(file),path.join(root,'skills-lab.html')).split(path.sep).join('/');
   html=`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><meta name="description" content="Public Skills Lab activities are available without an account."><meta http-equiv="refresh" content="0;url=${target}"><title>Student Skills Lab</title></head><body><p>Games are available without an account. <a href="${target}">Open the Skills Lab</a>.</p></body></html>`;
  }
  fs.writeFileSync(file,html.replace(/[ \t]+\n/g,'\n'));
 }
}
