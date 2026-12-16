const assert = require('node:assert/strict');
const fs = require('node:fs'), vm = require('node:vm'), crypto = require('node:crypto');
const read = f => fs.readFileSync(__dirname+'/'+f, 'utf8');
const dist = f => read('dist/'+f);
for (const f of fs.readdirSync(__dirname+'/dist')) assert.equal(dist(f)===read('docs/'+f), true, f+' differs in docs');
for (const f of ['video-picks.js','videos.js','videos.css']) {
  const v = crypto.createHash('sha256').update(dist(f)).digest('hex').slice(0,10);
  for (const html of ['index.html','videos.html']) assert(dist(html).includes(f+'?v='+v),html+' cache key for '+f);
}
const audit = JSON.parse(read('source/video-picks-20261216.json'));
const rows = JSON.parse(vm.runInNewContext(dist('video-picks.js')+';JSON.stringify(VIDEO_PICKS)'));
const sources=new Set(), urls=new Set(), ids=new Set(), topics = new Map(audit.topics.map(m=>[m.rank,m]));
const platforms={};
assert.equal(rows.length,67);assert.equal(topics.size,rows.length);
assert.equal(new Set(rows.map(r=>r.rank)).size,rows.length);
for (const r of rows) {
  const original=topics.get(r.rank);
  assert.equal(r.name,original.keyword);
  assert.ok(r.links.length>0 && r.note);
  for (const l of r.links) {
    assert.equal(new URL(l.url).protocol,'https:');
    assert(l.label && l.title && !sources.has(l.url));
    sources.add(l.url);
  }
  assert.equal(r.top.length,10);
  assert.equal(r.top.filter(p=>p.added).length,r.rank===74?10:7);
  assert(r.links.some(l=>l.added) && r.top.some(p=>p.fresh));
  for(const [i,p] of r.top.entries()){
    const record=original.videos[i];
    const u=new URL(p.url);
    assert.equal(u.protocol,'https:');
    assert.equal(u.hostname, {YouTube:'www.youtube.com',TikTok:'www.tiktok.com',Instagram:'www.instagram.com'}[p.platform]);
    const id=u.searchParams.get('v')||u.pathname.split('/').filter(Boolean).at(-1);
    assert.equal(record.id,id);
    assert.equal(!!record.newSearch,!!p.fresh);
    assert.ok(!ids.has(id) && !urls.has(p.url) && !u.pathname.includes('/@/video/'));
    ids.add(id);urls.add(p.url);
    assert.equal(p.views,record.views);
    assert.equal(p.approx,record.approx);
    assert(p.title && p.author && p.views>0 && (!i||r.top[i-1].views>=p.views));
    platforms[p.platform]=(platforms[p.platform]||0)+1;
  }
}
for(const u of urls)assert(!sources.has(u));
assert.equal(sources.size,audit.links);
assert.equal(urls.size,audit.top);
assert.deepEqual(platforms,audit.platforms);
console.log('PASS',rows.length,'topics,',sources.size,'source links,',urls.size,'videos',platforms);
