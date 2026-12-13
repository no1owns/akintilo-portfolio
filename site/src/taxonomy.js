// Capability taxonomy (2026-12). One primary `category` per project drives its card label;
// optional `capabilities` let a project also appear under other filters. The earlier five
// categories and their legacy paths still resolve through the maps below, so old links and
// bookmarks land on the closest current filter. Shared by App.jsx and prerender.mjs; the
// CMS (admin/editor.js) keeps its own copy of CATEGORIES because it loads without modules.

export const CATEGORIES = [
  'Brand Systems',
  'Campaigns and Partnerships',
  'Web and Digital Experiences',
  'Presentations and Storytelling',
  'Events and Environments',
  'Creative Tools and AI',
];

// Earlier category names, as they appear in old ?category= links.
export const LEGACY_CATEGORIES = {
  'Partnerships': 'Campaigns and Partnerships',
  'Technical Storytelling': 'Presentations and Storytelling',
  'Communications': 'Presentations and Storytelling',
};

// Legacy category paths, prerendered as pages that open the matching filter.
export const PATH_ALIASES = {
  'brand-storytelling': 'Brand Systems',
  'partnership-campaigns': 'Campaigns and Partnerships',
  'technical-storytelling': 'Presentations and Storytelling',
  'communications': 'Presentations and Storytelling',
  'events-and-environments': 'Events and Environments',
};

// Returns the current filter for a category name, 'All' for All, or null.
export function normalizeCategory(value) {
  if (!value) return null;
  if (value === 'All') return 'All';
  if (CATEGORIES.includes(value)) return value;
  return LEGACY_CATEGORIES[value] || null;
}

export function projectMatches(project, category) {
  return project.category === category || (project.capabilities || []).includes(category);
}

export const CATEGORY_LABELS = {
  'Brand Systems':'Brand & Identity',
  'Campaigns and Partnerships':'Campaigns & Partnerships',
  'Web and Digital Experiences':'Web & Digital Design',
  'Presentations and Storytelling':'Presentations & Motion',
  'Events and Environments':'Events & Environments',
  'Creative Tools and AI':'AI & Creative Tools',
};
export const COMPANY_FILTERS = [
  ['appomni','AppOmni'], ['mongodb','MongoDB'], ['docusign','DocuSign'],
  ['navan','TripActions'], ['secureframe','Secureframe'], ['meta','Meta'], ['other','Other clients'],
];
export function companyMatches(project, company) {
  if (company === 'meta') return project.company === 'Meta';
  if (company === 'other') return !COMPANY_FILTERS.slice(0,5).some(([id]) => id === project.collection) && project.company !== 'Meta';
  return project.collection === company;
}
export function workSelection(location) {
  const query = new URLSearchParams(location.search);
  const path = decodeURIComponent(location.pathname).replace(/^\/|\/$/g,'');
  if (PATH_ALIASES[path]) return {mode:'Capability', choice:PATH_ALIASES[path]};
  const company = query.get('company');
  if (COMPANY_FILTERS.some(([id]) => id === company)) return {mode:'Company', choice:company};
  const choice = normalizeCategory(query.get('category')) || 'Selected';
  return {mode:query.get('filter') === 'company' && (choice === 'Selected' || choice === 'All') ? 'Company' : 'Capability', choice};
}
export function workSelectionURL(mode, choice, search = '') {
  const query = new URLSearchParams(search);
  query.delete('category'); query.delete('company'); query.delete('filter');
  if (mode === 'Company') {
    query.set('filter','company');
    if (choice === 'All') query.set('category','All');
    else if (choice !== 'Selected') query.set('company',choice);
  } else if (choice !== 'Selected') query.set('category',choice);
  const params=query.toString();
  return '/' + (params?'?'+params:'') + '#work';
}
