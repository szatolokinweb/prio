import type { Item } from '../types';

export function generateAllPairs(items: Item[]): [string, string][] {
  const pairs: [string, string][] = [];
  for (let i = 0; i < items.length; i++) {
    for (let j = i + 1; j < items.length; j++) {
      pairs.push([items[i].id, items[j].id]);
    }
  }
  return pairs;
}

export function normalizePair(a: string, b: string): [string, string] {
  return a < b ? [a, b] : [b, a];
}

export function pairKey(a: string, b: string): string {
  const [id1, id2] = normalizePair(a, b);
  return `${id1}-${id2}`;
}
