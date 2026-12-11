// Card destinations are deliberately independent of the browser and safe during prerendering.
function external(value) {
  if (typeof value !== 'string' || !value.trim()) return '';
  try {
    const url = new URL(value.trim());
    return ['https:', 'http:'].includes(url.protocol) ? url.href : '';
  } catch { return ''; }
}

export function experimentLinks(e) {
  // The app/prerenderer use exact root-relative, single-segment detail routes.
  const detail = typeof e.detailUrl === 'string' && /^\/[a-z0-9]+(?:-[a-z0-9]+)*$/.test(e.detailUrl) ? e.detailUrl : '';
  const live = external(e.liveUrl);
  const source = external(e.sourceUrl);
  const externalLink = live ? {url: live, label: 'Visit live project', external: true} :
    source ? {url: source, label: 'View source', external: true} : null;
  return detail
    ? {primary: {url: detail, label: 'View experiment', external: false}, secondary: externalLink}
    : {primary: externalLink, secondary: null};
}
