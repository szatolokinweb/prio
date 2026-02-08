import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ItemList } from '../components/ItemList';
import { Search, Filter } from 'lucide-react';

export function Collection() {
  const { state, setState } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterComparisons, setFilterComparisons] = useState<number | undefined>();

  const addItem = (text: string) => {
    const itemsWithComparisons = state.items.filter((i) => i.comparisonsCount > 0);
    const minRating =
      itemsWithComparisons.length > 0
        ? Math.min(...itemsWithComparisons.map((i) => i.rating), 0)
        : 0;
    const newItem = {
      id: `item-${Date.now()}-${Math.random().toString(36).slice(2)}`,
      text,
      rating: minRating - 1,
      comparisonsCount: 0,
    };
    setState((prev) => ({
      ...prev,
      items: [...prev.items, newItem],
    }));
  };

  const editItem = (id: string, text: string) => {
    setState((prev) => ({
      ...prev,
      items: prev.items.map((item) =>
        item.id === id ? { ...item, text } : item
      ),
    }));
  };

  const deleteItem = (id: string) => {
    setState((prev) => ({
      ...prev,
      items: prev.items.filter((item) => item.id !== id),
      comparisons: prev.comparisons.filter(
        (c) => c.itemAId !== id && c.itemBId !== id
      ),
    }));
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
          Коллекция
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Управление элементами коллекции
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Поиск..."
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="w-5 h-5 text-gray-400" />
          <select
            value={filterComparisons ?? ''}
            onChange={(e) =>
              setFilterComparisons(
                e.target.value === '' ? undefined : parseInt(e.target.value, 10)
              )
            }
            className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
          >
            <option value="">Все элементы</option>
            <option value="1">≥ 1 сравнение</option>
            <option value="5">≥ 5 сравнений</option>
            <option value="10">≥ 10 сравнений</option>
          </select>
        </div>
      </div>

      <ItemList
        items={state.items}
        onAdd={addItem}
        onEdit={editItem}
        onDelete={deleteItem}
        searchQuery={searchQuery}
        filterByComparisons={filterComparisons}
      />
    </div>
  );
}
