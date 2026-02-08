import { useApp } from '../context/AppContext';
import { ComparisonTest } from '../components/ComparisonTest';

export function Test() {
  const { state, setState } = useApp();
  const { items, comparisons } = state;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
          Бесконечный тест
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Сравнивайте элементы попарно. Приоритет — непоказанным парам.
        </p>
      </div>

      <ComparisonTest items={items} comparisons={comparisons} setState={setState} />
    </div>
  );
}
