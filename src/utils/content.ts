import { getCollection, getEntry } from 'astro:content';

/** Published projects in display order. The Markdown body is the card description. */
export async function getProjects() {
  const entries = await getCollection('projects', ({ data }) => !data.draft);
  return entries
    .sort((a, b) => a.data.order - b.data.order)
    .map(({ data, body }) => ({ ...data, description: (body ?? '').trim() }));
}

export type ProjectView = Awaited<ReturnType<typeof getProjects>>[number];

export async function getSite() {
  const entry = await getEntry('site', 'site');
  if (!entry) throw new Error('Missing src/content/pages/site.yaml');
  return entry.data;
}

export async function getHome() {
  const entry = await getEntry('home', 'home');
  if (!entry) throw new Error('Missing src/content/pages/home.yaml');
  return entry.data;
}

export async function getAbout() {
  const entry = await getEntry('about', 'about');
  if (!entry) throw new Error('Missing src/content/pages/about.yaml');
  return entry.data;
}
