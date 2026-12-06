(function(root){
function formatMetric(n){if(n===null||n===undefined)return '미확인';return new Intl.NumberFormat('ko-KR',{maximumFractionDigits:n>=1e8?4:4}).format(n/(n>=1e8?1e8:1e4))+(n>=1e8?'억':'만');}
function summarize(rows){const seen=new Set();const valid=rows.filter(r=>r.date&&r.date>='2026-01-01'&&r.date<='2026-11-25'&&!seen.has(r.url)&&seen.add(r.url));return {posts:valid.length,views:valid.reduce((s,r)=>s+(r.views??0),0),likes:valid.reduce((s,r)=>s+(r.likes??0),0),viewCoverage:valid.filter(r=>r.views!=null).length,likeCoverage:valid.filter(r=>r.likes!=null).length};}
const api={formatMetric,summarize};if(typeof module!=='undefined')module.exports=api;else root.metrics=api;
})(typeof window==='undefined'?globalThis:window);
