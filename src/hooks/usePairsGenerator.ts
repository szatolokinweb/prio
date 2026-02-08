import { useMemo } from 'react';
import type { Item } from '../types';
import { generateAllPairs, pairKey } from '../utils/pairsGenerator';

export function usePairsGenerator(items: Item[], shownPairKeys: Set<string>) {
  const allPairs = useMemo(() => generateAllPairs(items), [items]);

  const unshownPairs = useMemo(() => {
    return allPairs.filter((p) => !shownPairKeys.has(pairKey(p[0], p[1])));
  }, [allPairs, shownPairKeys]);

  const totalPairs = allPairs.length;
  const shownCount = totalPairs - unshownPairs.length;
  const progressPercent = totalPairs > 0 ? (shownCount / totalPairs) * 100 : 0;

  return {
    allPairs,
    unshownPairs,
    totalPairs,
    shownCount,
    progressPercent,
  };
}
