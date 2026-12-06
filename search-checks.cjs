const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const ctx={};vm.createContext(ctx);
if(fs.existsSync(__dirname+'/dist/search.js'))vm.runInContext(fs.readFileSync(__dirname+'/dist/search.js','utf8'),ctx);
assert.equal(typeof ctx.matchesKeyword,'function','whitespace-tolerant keyword search must exist');
for(const query of ['나는 이런선택','이런 선택','해 버려','선택 나는','나는이런선택을해버려','  나는   선택  ']) assert.equal(ctx.matchesKeyword('나는 이런선택을 해버려',query),true,query);
assert.equal(ctx.matchesKeyword('나는 이런 선택을 해버려','선택 사과'),false);
assert.equal(ctx.matchesKeyword('나는 이런 선택을 해버려',''),true);
console.log('PASS: whitespace, word combinations, order, empty and unrelated queries');
