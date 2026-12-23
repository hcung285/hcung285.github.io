import { getCollection } from 'astro:content';

/** Grouped by series, then in reading order. Drafts appear in `npm run dev` only. */
export async function getNotes() {
  const notes = await getCollection('notes', ({ data }) => import.meta.env.DEV || !data.draft);
  return notes.sort((a, b) => a.data.series.localeCompare(b.data.series, 'vi') || a.data.order - b.data.order);
}
