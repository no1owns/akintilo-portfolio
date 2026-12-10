// Legacy and sunset URLs (2026-12). Each entry in content/redirects.json becomes a small
// static page that forwards visitors to the successor page, so saved links keep working
// after the domain move. Kept free of build dependencies so the tests can import it.
const escapeHtml=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

export function validateRedirects(redirects,routes){
  const seen=new Set();
  for(const {from,to} of redirects){
    if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(from||''))throw new Error(`Redirect "${from}" must be a lowercase slug.`);
    if(!String(to||'').startsWith('/'))throw new Error(`Redirect /${from} must point to a site path, not "${to}".`);
    if(seen.has(from))throw new Error(`/${from} is listed twice in content/redirects.json.`);
    if(routes.includes(from))throw new Error(`/${from} is both a published page and a redirect.`);
    seen.add(from);
  }
}

// Site path for a route, with the trailing slash GitHub Pages uses for folder pages.
export function pagePath(route){return route?'/'+route.replace(/^\/|\/$/g,'')+'/':'/';}

export function redirectPage({to,label},siteUrl){
  const target=escapeHtml(to);
  // The canonical points at the successor page itself, without any #section anchor.
  const base=to.replace(/#.*$/,'');
  const path=/[?]/.test(base)||base==='/'?base:pagePath(base);
  const canonical=siteUrl?escapeHtml(new URL(path,siteUrl).href):escapeHtml(path);
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Moved | Ayodeji Akintilo</title><meta name="description" content="This page has moved."><meta name="robots" content="noindex"><link rel="canonical" href="${canonical}"><meta http-equiv="refresh" content="0; url=${target}"><script>location.replace(${JSON.stringify(to)})</script></head><body><p>This page has moved. <a href="${target}">Continue to ${escapeHtml(label||'the new page')}</a>.</p></body></html>`;
}
