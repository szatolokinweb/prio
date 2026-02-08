import type { Item } from '../types';

interface PairCardProps {
  itemA: Item;
  itemB: Item;
  onChooseA: () => void;
  onChooseB: () => void;
  onSkip: () => void;
}

export function PairCard({ itemA, itemB, onChooseA, onChooseB, onSkip }: PairCardProps) {
  return (
    <div className="animate-fade-in">
      <p className="text-center text-gray-500 dark:text-gray-400 mb-4">
        Что лучше?
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <button
          onClick={onChooseA}
          className="p-6 rounded-xl border-2 border-gray-200 dark:border-gray-600 hover:border-accent-500 dark:hover:border-accent-500 bg-white dark:bg-gray-800 shadow-md hover:shadow-lg transition-all duration-200 text-left group"
        >
          <div className="text-lg font-medium text-gray-900 dark:text-gray-100 group-hover:text-accent-600 dark:group-hover:text-accent-400">
            {itemA.text}
          </div>
          <div className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            Рейтинг: {itemA.rating} · Сравнений: {itemA.comparisonsCount}
          </div>
        </button>
        <button
          onClick={onChooseB}
          className="p-6 rounded-xl border-2 border-gray-200 dark:border-gray-600 hover:border-accent-500 dark:hover:border-accent-500 bg-white dark:bg-gray-800 shadow-md hover:shadow-lg transition-all duration-200 text-left group"
        >
          <div className="text-lg font-medium text-gray-900 dark:text-gray-100 group-hover:text-accent-600 dark:group-hover:text-accent-400">
            {itemB.text}
          </div>
          <div className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            Рейтинг: {itemB.rating} · Сравнений: {itemB.comparisonsCount}
          </div>
        </button>
      </div>
      <div className="flex justify-center gap-3">
        <button
          onClick={onChooseA}
          className="px-6 py-2 rounded-lg bg-accent-500 hover:bg-accent-600 text-white font-medium transition-colors"
        >
          Первый лучше
        </button>
        <button
          onClick={onSkip}
          className="px-6 py-2 rounded-lg bg-gray-200 dark:bg-gray-600 hover:bg-gray-300 dark:hover:bg-gray-500 text-gray-800 dark:text-gray-200 font-medium transition-colors"
        >
          Пропустить
        </button>
        <button
          onClick={onChooseB}
          className="px-6 py-2 rounded-lg bg-accent-500 hover:bg-accent-600 text-white font-medium transition-colors"
        >
          Второй лучше
        </button>
      </div>
    </div>
  );
}
