import fs from 'node:fs';import assert from 'node:assert/strict';import {validateBody} from './content-policy.mjs';
const read=p=>JSON.parse(fs.readFileSync(p,'utf8'));const guides=read('content/guides.json'),projects=read('content/projects.json'),reviews=read('content/reviews.json');
assert.equal(guides.length,100);for(const k of ['slug','title','description'])assert.equal(new Set(guides.map(g=>g[k])).size,100);assert.equal(projects.length,25);assert.equal(reviews.length,5);assert.equal(read('content/services.json').length,7);assert.equal(read('content/faqs.json').length,20);
for(const g of guides){assert.match(g.slug,/^[a-z0-9-]+$/);const a=read('content/articles/'+g.slug+'.json');validateBody(a.body);assert(a.related.every(s=>guides.some(g=>g.slug===s)));assert(a.sections.every((s,i)=>a.body.includes('id="section-'+(i+1)+'"')));}
for(const a of [...guides,...projects,...reviews])assert(fs.existsSync('public'+a.image),a.image);
for(const bad of ['<script>alert(1)</script>','<p onclick="x">x</p>','<img src=x onerror=x>','<svg>','<h2 id="x">x</h2>','<a href="javascript:x">x</a>'])assert.throws(()=>validateBody(bad));
assert.equal(read('wrangler.jsonc').assets.directory,'./out');console.log('PASS: 100 guides, 25 projects, 5 testimonials, 7 services, 20 FAQs, 130 indexed images, related links, article anchors, 6 hostile markup tests, static config.');
