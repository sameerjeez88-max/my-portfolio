export async function getPosts(){ const r=await fetch(process.env.WP_GRAPHQL,{method:'POST'}); return r.json(); }
