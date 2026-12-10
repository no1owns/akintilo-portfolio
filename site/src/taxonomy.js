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
