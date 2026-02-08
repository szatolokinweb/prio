import { useCallback } from 'react';
import type { AppState, Comparison, Item } from '../types';
import { generateAllPairs, pairKey } from '../utils/pairsGenerator';

type UpdateState = (updater: (prev: AppState) => AppState) => void;

export function useComparisons(
  items: Item[],
  comparisons: Comparison[],
  setState: UpdateState
) {
  const recordComparison = useCallback(
    (itemAId: string, itemBId: string, result: 'A' | 'B' | 'skip') => {
      const now = Date.now();
      const comparison: Comparison = {
        id: `cmp-${now}-${Math.random().toString(36).slice(2)}`,
        itemAId,
        itemBId,
        result,
        timestamp: now,
      };

      setState((prev) => {
        let newItems = [...prev.items];

        if (result === 'A') {
          newItems = newItems.map((item) => {
            if (item.id === itemAId) {
              return {
                ...item,
                rating: item.rating + 1,
                comparisonsCount: item.comparisonsCount + 1,
                lastComparedAt: now,
              };
            }
            if (item.id === itemBId) {
              return {
                ...item,
                rating: item.rating - 1,
                comparisonsCount: item.comparisonsCount + 1,
                lastComparedAt: now,
              };
            }
            return item;
          });
        } else if (result === 'B') {
          newItems = newItems.map((item) => {
            if (item.id === itemBId) {
              return {
                ...item,
                rating: item.rating + 1,
                comparisonsCount: item.comparisonsCount + 1,
                lastComparedAt: now,
              };
            }
            if (item.id === itemAId) {
              return {
                ...item,
                rating: item.rating - 1,
                comparisonsCount: item.comparisonsCount + 1,
                lastComparedAt: now,
              };
            }
            return item;
          });
        } else {
          newItems = newItems.map((item) => {
            if (item.id === itemAId || item.id === itemBId) {
              return {
                ...item,
                comparisonsCount: item.comparisonsCount + 1,
                lastComparedAt: now,
              };
            }
            return item;
          });
        }

        return {
          ...prev,
          items: newItems,
          comparisons: [...prev.comparisons, comparison],
        };
      });
    },
    [setState]
  );

  const shownPairsSet = useCallback(() => {
    const set = new Set<string>();
    for (const c of comparisons) {
      if (c.result) {
        set.add(pairKey(c.itemAId, c.itemBId));
      }
    }
    return set;
  }, [comparisons]);

  const getNextPair = useCallback(
    (excludePair?: [string, string]): [string, string] | null => {
      const allPairs = generateAllPairs(items);
      if (allPairs.length === 0) return null;

      const shown = shownPairsSet();
      const unshown = allPairs.filter((p) => !shown.has(pairKey(p[0], p[1])));

      let candidates: [string, string][] = unshown.length > 0 ? unshown : allPairs;

      if (excludePair) {
        const [a, b] = excludePair;
        const excludeKey = pairKey(a, b);
        candidates = candidates.filter((p) => pairKey(p[0], p[1]) !== excludeKey);
        if (candidates.length === 0) {
          candidates = unshown.length > 0 ? unshown : allPairs;
        }
      }

      if (candidates.length === 0) return null;
      return candidates[Math.floor(Math.random() * candidates.length)];
    },
    [items, shownPairsSet]
  );

  return { recordComparison, getNextPair, shownPairsSet };
}
