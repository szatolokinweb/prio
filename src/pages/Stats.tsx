import { useApp } from '../context/AppContext';
import { StatsPanel } from '../components/StatsPanel';
import { RotateCcw, Download, Upload } from 'lucide-react';
import { useRef, useState } from 'react';

export function Stats() {
  const { state, resetHistory, exportData, importData } = useApp();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [importError, setImportError] = useState<string | null>(null);

  const handleExport = () => {
    const data = exportData();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `prio-export-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImportError(null);
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const json = reader.result as string;
        const ok = importData(json);
        if (!ok) throw new Error('Неверный формат данных');
      } catch (err) {
        setImportError(err instanceof Error ? err.message : 'Ошибка импорта');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
          Статистика
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Обзор и управление данными
        </p>
      </div>

      <StatsPanel items={state.items} comparisonsCount={state.comparisons.length} />

      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
          Действия
        </h3>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={handleExport}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-accent-500 hover:bg-accent-600 text-white font-medium transition-colors"
          >
            <Download className="w-4 h-4" />
            Экспорт данных
          </button>
          <button
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-200 dark:bg-gray-600 hover:bg-gray-300 dark:hover:bg-gray-500 text-gray-800 dark:text-gray-200 font-medium transition-colors"
          >
            <Upload className="w-4 h-4" />
            Импорт данных
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json"
            onChange={handleImport}
            className="hidden"
          />
          <button
            onClick={() => {
              if (confirm('Сбросить всю историю сравнений? Рейтинги будут обнулены.')) {
                resetHistory();
              }
            }}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-100 dark:bg-red-900/30 hover:bg-red-200 dark:hover:bg-red-900/50 text-red-700 dark:text-red-300 font-medium transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            Сбросить историю
          </button>
        </div>
        {importError && (
          <p className="text-red-600 dark:text-red-400 text-sm">{importError}</p>
        )}
      </div>
    </div>
  );
}
