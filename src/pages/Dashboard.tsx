import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { StatsPanel } from '../components/StatsPanel';
import { sortByRating } from '../utils/ratingCalculator';
import { FolderOpen, Trophy, FlaskConical } from 'lucide-react';

export function Dashboard() {
  const { state } = useApp();
  const { items, comparisons } = state;
  const sorted = sortByRating(items);

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
          Обзор
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Коллекция: {items.length} элементов · {comparisons.length} сравнений
        </p>
      </div>

      <StatsPanel items={items} comparisonsCount={comparisons.length} />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link
          to="/collection"
          className="flex items-center gap-4 p-6 rounded-xl bg-white dark:bg-gray-800 shadow-md border border-gray-100 dark:border-gray-700 hover:border-accent-300 dark:hover:border-accent-700 hover:shadow-lg transition-all"
        >
          <div className="p-3 rounded-lg bg-accent-100 dark:bg-accent-900/30">
            <FolderOpen className="w-8 h-8 text-accent-600 dark:text-accent-400" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-gray-100">
              Управление коллекцией
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Добавление и редактирование элементов
            </p>
          </div>
        </Link>
        <Link
          to="/rating"
          className="flex items-center gap-4 p-6 rounded-xl bg-white dark:bg-gray-800 shadow-md border border-gray-100 dark:border-gray-700 hover:border-accent-300 dark:hover:border-accent-700 hover:shadow-lg transition-all"
        >
          <div className="p-3 rounded-lg bg-accent-100 dark:bg-accent-900/30">
            <Trophy className="w-8 h-8 text-accent-600 dark:text-accent-400" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-gray-100">
              Рейтинг
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Drag-and-drop сортировка
            </p>
          </div>
        </Link>
        <Link
          to="/test"
          className="flex items-center gap-4 p-6 rounded-xl bg-white dark:bg-gray-800 shadow-md border border-gray-100 dark:border-gray-700 hover:border-accent-300 dark:hover:border-accent-700 hover:shadow-lg transition-all"
        >
          <div className="p-3 rounded-lg bg-accent-100 dark:bg-accent-900/30">
            <FlaskConical className="w-8 h-8 text-accent-600 dark:text-accent-400" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-gray-100">
              Тест сравнений
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Попарное сравнение
            </p>
          </div>
        </Link>
      </div>

      {sorted.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Топ рейтинга
          </h3>
          <div className="space-y-2">
            {sorted.slice(0, 5).map((item, idx) => (
              <div
                key={item.id}
                className="flex items-center gap-4 p-3 rounded-lg bg-white dark:bg-gray-800 shadow border border-gray-100 dark:border-gray-700"
              >
                <span className="w-8 h-8 flex items-center justify-center rounded-full bg-accent-100 dark:bg-accent-900/30 text-accent-600 dark:text-accent-400 font-bold text-sm">
                  {idx + 1}
                </span>
                <span className="flex-1 font-medium text-gray-900 dark:text-gray-100">
                  {item.text}
                </span>
                <span className="text-accent-600 dark:text-accent-400 font-medium">
                  {item.rating}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
