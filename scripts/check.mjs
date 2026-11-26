import {readFileSync,existsSync} from 'node:fs';
import assert from 'node:assert/strict';
const list=JSON.parse(readFileSync('src/data/projects.json','utf8'));
assert.equal(list.length,18);
for(const p of list){assert.ok(p.url.startsWith('https://'),p.slug+' needs a link');assert.ok(existsSync('public'+p.image),p.image+' is missing');}
for(let i=0;i<7;i++){const a=JSON.parse(readFileSync('public/assets/service-'+i+'.json','utf8'));assert.ok(a.layers.length>0&&a.op>a.ip);}
console.log('PASS: 18 projects with images and links, 7 service animations.');
