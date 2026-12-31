const test=require('node:test'); const assert=require('node:assert/strict');
const { headline }=require('./index.js');
test('headline worked example',()=>{ assert.equal(headline(3,'Apartment','DHA Lahore'),'3 Bed Apartment in DHA Lahore'); });
