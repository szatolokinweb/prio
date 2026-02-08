import { useState } from 'react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import type { Item } from '../types';

interface ItemListProps {
  items: Item[];
  onAdd: (text: string) => void;
  onEdit: (id: string, text: string) => void;
  onDelete: (id: string) => void;
  searchQuery?: string;
  filterByComparisons?: number;
}

export function ItemList({
  items,
  onAdd,
  onEdit,
  onDelete,
  searchQuery = '',
  filterByComparisons,
}: ItemListProps) {
  const [newText, setNewText] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editText, setEditText] = useState('');
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const filteredItems = items.filter((item) => {
    const matchesSearch =
      !searchQuery ||
      item.text.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter =
      filterByComparisons == null ||
      item.comparisonsCount >= filterByComparisons;
    return matchesSearch && matchesFilter;
  });

  const handleAdd = () => {
    const text = newText.trim();
    if (text) {
      onAdd(text);
      setNewText('');
    }
  };

  const handleStartEdit = (item: Item) => {
    setEditingId(item.id);
    setEditText(item.text);
  };

  const handleSaveEdit = () => {
    if (editingId && editText.trim()) {
      onEdit(editingId, editText.trim());
      setEditingId(null);
      setEditText('');
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditText('');
  };

  const handleDelete = (id: string) => {
    if (deleteConfirmId === id) {
      onDelete(id);
      setDeleteConfirmId(null);
    } else {
      setDeleteConfirmId(id);
      setTimeout(() => setDeleteConfirmId(null), 3000);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <input
          type="text"
          value={newText}
          onChange={(e) => setNewText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
          placeholder="Новый элемент..."
          className="flex-1 px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-500 focus:ring-2 focus:ring-accent-500 focus:border-transparent"
        />
        <button
          onClick={handleAdd}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-accent-500 hover:bg-accent-600 text-white font-medium transition-colors"
        >
          <Plus className="w-4 h-4" />
          Добавить
        </button>
      </div>

      <ul className="space-y-2">
        {filteredItems.map((item) => (
          <li
            key={item.id}
            className="flex items-center gap-2 p-3 rounded-lg bg-white dark:bg-gray-800 shadow border border-gray-100 dark:border-gray-700"
          >
            {editingId === item.id ? (
              <>
                <input
                  type="text"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleSaveEdit();
                    if (e.key === 'Escape') handleCancelEdit();
                  }}
                  className="flex-1 px-3 py-1 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900"
                  autoFocus
                />
                <button
                  onClick={handleSaveEdit}
                  className="p-1 text-green-600 hover:bg-green-100 dark:hover:bg-green-900/30 rounded"
                >
                  ✓
                </button>
                <button
                  onClick={handleCancelEdit}
                  className="p-1 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
                >
                  ✕
                </button>
              </>
            ) : (
              <>
                <span className="flex-1 text-gray-900 dark:text-gray-100">
                  {item.text}
                </span>
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  {item.comparisonsCount} сравн.
                </span>
                <button
                  onClick={() => handleStartEdit(item)}
                  className="p-2 text-gray-500 hover:text-accent-600 hover:bg-accent-50 dark:hover:bg-accent-900/20 rounded-lg transition-colors"
                  title="Редактировать"
                >
                  <Pencil className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(item.id)}
                  className={`p-2 rounded-lg transition-colors ${
                    deleteConfirmId === item.id
                      ? 'bg-red-500 text-white hover:bg-red-600'
                      : 'text-gray-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20'
                  }`}
                  title={deleteConfirmId === item.id ? 'Нажмите ещё раз для удаления' : 'Удалить'}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </>
            )}
          </li>
        ))}
      </ul>

      {filteredItems.length === 0 && (
        <p className="text-center text-gray-500 dark:text-gray-400 py-8">
          {items.length === 0
            ? 'Добавьте первый элемент'
            : 'Нет элементов по заданным фильтрам'}
        </p>
      )}
    </div>
  );
}
