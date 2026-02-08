import { useEffect } from 'react';
import { PairCard } from './PairCard';
import { ProgressBar } from './ProgressBar';
import { useTestSession } from '../hooks/useTestSession';

interface ComparisonTestProps {
  items: import('../types').Item[];
  comparisons: import('../types').Comparison[];
  setState: (updater: (prev: import('../types').AppState) => import('../types').AppState) => void;
}

export function ComparisonTest({ items, comparisons, setState }: ComparisonTestProps) {
  const {
    currentPair,
    startNext,
    choose,
    totalPairs,
    shownCount,
    progressPercent,
  } = useTestSession(items, comparisons, setState);

  useEffect(() => {
    if (items.length >= 2 && totalPairs > 0 && !currentPair) {
      startNext();
    }
  }, [items.length, totalPairs, currentPair, startNext]);

  if (items.length < 2) {
    return (
      <div className="text-center py-16 text-gray-500 dark:text-gray-400">
        <p className="text-lg">Добавьте минимум 2 элемента для сравнения</p>
      </div>
    );
  }

  const itemA = currentPair
    ? items.find((i) => i.id === currentPair[0])
    : null;
  const itemB = currentPair
    ? items.find((i) => i.id === currentPair[1])
    : null;

  if (!currentPair || !itemA || !itemB) {
    return (
      <div className="text-center py-16">
        <ProgressBar
          percent={progressPercent}
          total={totalPairs}
          current={shownCount}
          className="max-w-md mx-auto mb-4"
        />
        <p className="text-gray-500 dark:text-gray-400">
          Загрузка следующей пары...
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <ProgressBar
        percent={progressPercent}
        total={totalPairs}
        current={shownCount}
        className="max-w-md mx-auto"
      />
      <PairCard
        itemA={itemA}
        itemB={itemB}
        onChooseA={() => choose('A')}
        onChooseB={() => choose('B')}
        onSkip={() => choose('skip')}
      />
    </div>
  );
}
