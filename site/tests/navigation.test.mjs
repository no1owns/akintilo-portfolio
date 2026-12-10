import test from 'node:test';
import assert from 'node:assert/strict';
import {nextProject, isCurrentPath} from '../src/navigation.js';

const projects = [
  {slug: 'a', category: 'Brand Systems', collection: 'docusign'},
  {slug: 'b', category: 'Brand Systems'},
  {slug: 'c', category: 'Campaigns and Partnerships', collection: 'docusign'},
  {slug: 'd', category: 'Campaigns and Partnerships'},
  {slug: 'e', category: 'Events and Environments'},
];
const collections = [{slug: 'docusign', company: 'DocuSign', linkedProjects: ['a', 'c']}];

test('next project stays in the collection, then the category, then overall order', () => {
  assert.deepEqual(nextProject(projects, projects[0], collections), {project: projects[2], label: 'Next in DocuSign'});
  assert.deepEqual(nextProject(projects, projects[2], collections), {project: projects[3], label: 'Next in Campaigns and Partnerships'});
  assert.deepEqual(nextProject(projects, projects[1], collections), {project: projects[2], label: 'Next project'});
  assert.deepEqual(nextProject(projects, projects[4], collections), {project: projects[0], label: 'Next project'});
});

test('nav marks the current page with or without a trailing slash', () => {
  assert.ok(isCurrentPath('/about/', '/about'));
  assert.ok(isCurrentPath('/about', '/about'));
  assert.ok(isCurrentPath('/', '/'));
  assert.ok(!isCurrentPath('/visa/', '/'));
});
