const test=require('node:test'); const assert=require('node:assert/strict');
const { metaScore }=require('./index.js');
test('metaScore worked example',()=>{ assert.equal(metaScore('x'.repeat(40),'y'.repeat(140)),100); });
