// Project-to-project navigation (2026-12). "Next project" keeps a visitor inside the story
// they are in: the next project in the same company collection, then the next in the same
// category, and only then the next in overall order. `projects` is the published list,
// already sorted by `order`.
export function nextProject(projects, current, collections = []) {
  const collection = collections.find((c) => c.slug === current.collection);
  if (collection) {
    const list = (collection.linkedProjects || []).map((s) => projects.find((p) => p.slug === s)).filter(Boolean);
    const i = list.findIndex((p) => p.slug === current.slug);
    if (i > -1 && i < list.length - 1) return {project: list[i + 1], label: `Next in ${collection.company}`};
  }
  const same = projects.filter((p) => p.category === current.category);
  const j = same.findIndex((p) => p.slug === current.slug);
  if (j > -1 && j < same.length - 1) return {project: same[j + 1], label: `Next in ${current.category}`};
  const k = projects.findIndex((p) => p.slug === current.slug);
  return {project: projects[(k + 1) % projects.length], label: 'Next project'};
}

// The nav link for the page being viewed, tolerant of the trailing slash on prerendered pages.
export function isCurrentPath(pathname, url) {
  const here = (pathname || '/').replace(/\/+$/, '') || '/';
  return here === url;
}
