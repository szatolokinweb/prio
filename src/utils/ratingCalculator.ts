import type { Item } from '../types';

export function sortByRating(items: Item[]): Item[] {
  return [...items].sort((a, b) => {
    if (a.comparisonsCount === 0 && b.comparisonsCount === 0) {
      return 0;
    }
    if (a.comparisonsCount === 0) return 1;
    if (b.comparisonsCount === 0) return -1;
    return b.rating - a.rating;
  });
}

export function getMinRating(items: Item[]): number {
  if (items.length === 0) return 0;
  const itemsWithComparisons = items.filter((i) => i.comparisonsCount > 0);
  if (itemsWithComparisons.length === 0) return 0;
  return Math.min(...itemsWithComparisons.map((i) => i.rating));
}
