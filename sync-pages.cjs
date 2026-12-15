const fs = require('node:fs');
for (const name of ['index.html','search.js','related.js','verified-metrics.js','platform-counts.js','review-20261215.js']) fs.copyFileSync('dist/'+name,'docs/'+name);
console.log('Published files synchronized: dist -> docs');
