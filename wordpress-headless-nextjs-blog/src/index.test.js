const test=require('node:test'); const assert=require('node:assert/strict');
const { readingMinutes }=require('./index.js');
test('readingMinutes worked example',()=>{ assert.equal(readingMinutes(950),5); });
