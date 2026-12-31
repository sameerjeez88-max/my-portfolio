// AI FAQ Generator — core logic
function faqSchemaCount(faqs) {
  return faqs.filter(f=>f.q&&f.a).length;
}
module.exports = { faqSchemaCount };
