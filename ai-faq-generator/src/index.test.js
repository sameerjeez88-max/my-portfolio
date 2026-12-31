const test=require('node:test'); const assert=require('node:assert/strict');
const { faqSchemaCount }=require('./index.js');
test('faqSchemaCount worked example',()=>{ assert.equal(faqSchemaCount([{q:'a',a:'b'},{q:'',a:'x'}]),1); });
