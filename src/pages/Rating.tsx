import { useApp } from '../context/AppContext';
import { RatingTable } from '../components/RatingTable';

export function Rating() {
  const { state, setState } = useApp();
  const { items } = state;

  const handleReorder = (reorderedItems: typeof items) => {
    const n = reorderedItems.length;
    const updated = reorderedItems.map((item, index) => ({
      ...item,
      rating: n - 1 - index,
    }));
    setState((prev) => ({
      ...prev,
      items: updated,
    }));
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
          Рейтинг
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Перетаскивайте элементы для изменения порядка рейтинга
        </p>
      </div>

      <RatingTable items={items} onReorder={handleReorder} />
    </div>
  );
}