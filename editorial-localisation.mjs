import fs from 'node:fs';
const dictionaries=Object.fromEntries(['zh-hant','zh-hans'].map(locale=>[locale,JSON.parse(fs.readFileSync(new URL(`./data/editorial-${locale}.json`,import.meta.url),'utf8'))]));
const decode=s=>s.replaceAll('&amp;','&').replaceAll('&quot;','"').replaceAll('&#39;',"'").replaceAll('&#x27;',"'").replaceAll('&nbsp;',' ');
const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
export function translateEditorial(html,locale){
 const dict=dictionaries[locale];if(!dict)return html;
 return html.split(/(<script\b[^>]*>[\s\S]*?<\/script>|<style\b[^>]*>[\s\S]*?<\/style>|<[^>]+>)/gi).map(part=>{
  if(part.startsWith('<'))return part.replace(/(aria-label|title)="([^"]*)"/g,(match,key,value)=>dict[decode(value)] ? `${key}="${escape(dict[decode(value)])}"` : match);
  const text=decode(part.trim());let translated=dict[text];
  const collection=text.match(/^All (\d+) articles in this collection$/);
  if(collection)translated=locale==='zh-hant'?`此文集共${collection[1]}篇文章`:`此文集共${collection[1]}篇文章`;
  const archive=text.match(/^Complete chronological archive · (\d+) articles$/);
  if(archive)translated=locale==='zh-hant'?`完整時間序文章目錄 · ${archive[1]}篇文章`:`完整时间序文章目录 · ${archive[1]}篇文章`;
  if (translated === undefined && text.includes(" · ")) {
    const parts = text.split(" · ");
    if (parts.every(value => dict[value] !== undefined)) translated = parts.map(value => dict[value]).join(" · ");
  }
  if(translated===undefined)return part;
  return part.replace(part.trim(),`<span lang="${locale==='zh-hant'?'zh-Hant':'zh-Hans'}">${escape(translated)}</span>`);
 }).join('');
}

// Retag only fully translated wrappers. Explicit English child blocks remain English.
export function normaliseEditorialLanguages(html, locale) {
  if (!["zh-hant", "zh-hans"].includes(locale)) return html;
  const lang = locale === "zh-hant" ? "zh-Hant" : "zh-Hans";
  const tokens = html.split(/(<script\b[^>]*>[\s\S]*?<\/script>|<style\b[^>]*>[\s\S]*?<\/style>|<[^>]+>)/gi);
  const stack = [], voids = new Set(["area","base","br","col","embed","hr","img","input","link","meta","param","source","track","wbr"]);
  for (let i = 0; i < tokens.length; i++) {
    const token = tokens[i];
    if (/^<(?:script|style)\b/i.test(token)) continue;
    const closing = token.match(/^<\/([\w:-]+)/);
    if (closing) {
      const node = stack.pop();
      if (node && /\blang=["']en["']/.test(tokens[node.index]) && /[\u3400-\u9fff]/u.test(node.full) && !/[a-z]{2}/i.test(node.unmarked)) {
        tokens[node.index] = tokens[node.index].replace(/\blang=["']en["']/, `lang="${lang}"`);
      }
      continue;
    }
    const opening = token.match(/^<([\w:-]+)\b/);
    if (opening) {
      if (!voids.has(opening[1].toLowerCase()) && !/\/\s*>$/.test(token)) stack.push({index:i, full:"", unmarked:"", explicit:/\blang=/.test(token)});
      continue;
    }
    if (!token.startsWith("<")) {
      for (let j = 0; j < stack.length; j++) {
        stack[j].full += decode(token);
        if (!stack.slice(j + 1).some(node => node.explicit)) stack[j].unmarked += decode(token);
      }
    }
  }
  return tokens.join("");
}

// Keep the approved Mainland wording in generated copy, including TOC anchors.
// The proper name of the funding scheme retains its official wording.
export function normaliseSimplifiedCopy(html) {
 const terms = [["头戴装置","头戴设备"],["投影片","幻灯片"],["资讯","信息"],["透过","通过"],["连结","连接"],["支援","支持"],["储存","存储"],["质素","质量"]];
 return html.split(/(<script\b[^>]*>[\s\S]*?<\/script>|<style\b[^>]*>[\s\S]*?<\/style>)/gi).map(part=>{
  if (/^<(?:script|style)\b/i.test(part)) return part;
  const officialName="专业服务协进支援计划";
  part=part.replaceAll(officialName,"__OFFICIAL_FUNDING_SCHEME__");
  for (const [from,to] of terms) part=part.replaceAll(from,to);
  return part.replaceAll("__OFFICIAL_FUNDING_SCHEME__",officialName);
 }).join("");
}
