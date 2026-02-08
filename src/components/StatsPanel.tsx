import type { Item } from '../types';
import { generateAllPairs } from '../utils/pairsGenerator';

interface StatsPanelProps {
  items: Item[];
  comparisonsCount: number;
}

export function StatsPanel({ items, comparisonsCount }: StatsPanelProps) {
  const totalPairs = generateAllPairs(items).length;
  const maxComparisons = items.reduce(
    (max, i) => Math.max(max, i.comparisonsCount),
    0
  );
  const itemsWithComparisons = items.filter((i) => i.comparisonsCount > 0).length;

  const stats = [
    { label: 'Элементов', value: items.length },
    { label: 'Всего сравнений', value: comparisonsCount },
    { label: 'Возможных пар', value: totalPairs },
    { label: 'Элементов с сравнениями', value: itemsWithComparisons },
    { label: 'Макс. сравнений у элемента', value: maxComparisons === -Infinity ? 0 : maxComparisons },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
      {stats.map(({ label, value }) => (
        <div
          key={label}
          className="p-4 rounded-xl bg-white dark:bg-gray-800 shadow-md border border-gray-100 dark:border-gray-700"
        >
          <div className="text-sm text-gray-500 dark:text-gray-400">{label}</div>
          <div className="text-2xl font-bold text-accent-600 dark:text-accent-400 mt-1">
            {value}
          </div>
        </div>
      ))}
    </div>
  );
}
