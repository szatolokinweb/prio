import { useState, useCallback, useMemo } from 'react';
import type { Item } from '../types';
import { useComparisons } from './useComparisons';
import { usePairsGenerator } from './usePairsGenerator';

type UpdateState = (updater: (prev: import('../types').AppState) => import('../types').AppState) => void;

export function useTestSession(
  items: Item[],
  comparisons: import('../types').Comparison[],
  setState: UpdateState
) {
  const { recordComparison, getNextPair, shownPairsSet } = useComparisons(
    items,
    comparisons,
    setState
  );

  const shownSet = useMemo(() => shownPairsSet(), [shownPairsSet]);

  const { unshownPairs, totalPairs, shownCount, progressPercent } =
    usePairsGenerator(items, shownSet);

  const [currentPair, setCurrentPair] = useState<[string, string] | null>(null);
  const [previousPair, setPreviousPair] = useState<[string, string] | null>(null);

  const startNext = useCallback(() => {
    const exclude = currentPair ?? previousPair ?? undefined;
    const next = getNextPair(exclude);
    setPreviousPair(currentPair);
    setCurrentPair(next);
  }, [currentPair, previousPair, getNextPair]);

  const choose = useCallback(
    (result: 'A' | 'B' | 'skip') => {
      if (!currentPair) return;
      const [a, b] = currentPair;
      recordComparison(a, b, result);
      startNext();
    },
    [currentPair, recordComparison, startNext]
  );

  const resetSession = useCallback(() => {
    setCurrentPair(null);
    setPreviousPair(null);
    startNext();
  }, [startNext]);

  return {
    currentPair,
    startNext,
    choose,
    resetSession,
    unshownPairs,
    totalPairs,
    shownCount,
    progressPercent,
  };
}
