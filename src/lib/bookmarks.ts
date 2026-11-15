import { chalisas } from '@/data/chalisas';
import aartiCatalog from '@/data/aarti-catalog.json';

export const BOOKMARK_KEY = 'chalisadham-bookmarks';
const validSlugs = new Set([...chalisas, ...aartiCatalog].map(item => item.slug));

export function readBookmarks(): string[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(BOOKMARK_KEY) || '[]');
    return Array.isArray(value) ? [...new Set(value.filter((slug): slug is string => typeof slug === 'string' && validSlugs.has(slug)))] : [];
  } catch {
    return [];
  }
}
