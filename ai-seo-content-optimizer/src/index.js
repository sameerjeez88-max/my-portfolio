// AI SEO Content Optimizer — core logic
function keywordDensity(text,keyword) {
  const words=text.toLowerCase().split(/\s+/); const hits=words.filter(w=>w===keyword).length; return Math.round(hits/words.length*1000)/10;
}
module.exports = { keywordDensity };
