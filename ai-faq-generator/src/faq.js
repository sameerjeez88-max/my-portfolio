function schema(faqs){return {'@type':'FAQPage',mainEntity:faqs.map(f=>({'@type':'Question',name:f.q}))};} module.exports={schema};
