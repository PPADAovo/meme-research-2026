const fs = require('node:fs');
for (const name of ['mw4.js','index.html','videos.html','videos.css','videos.js','video-picks.js','search.js','related.js','verified-metrics.js','supplement-20261216.js','recount-dec16.js','platform-counts.js','review-20261215.js']) fs.copyFileSync('dist/'+name,'docs/'+name);
console.log('Published files synchronized: dist -> docs');
