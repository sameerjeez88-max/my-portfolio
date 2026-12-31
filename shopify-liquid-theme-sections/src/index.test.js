const test=require('node:test'); const assert=require('node:assert/strict');
const { discountPercent }=require('./index.js');
test('discountPercent worked example',()=>{ assert.equal(discountPercent(80,100),20); });
