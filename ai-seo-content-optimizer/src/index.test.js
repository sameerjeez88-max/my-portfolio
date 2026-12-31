const test=require('node:test'); const assert=require('node:assert/strict');
const { keywordDensity }=require('./index.js');
test('keywordDensity worked example',()=>{ assert.equal(keywordDensity('seo tips for seo growth','seo'),40); });
