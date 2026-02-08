import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import type { Item } from '../types';
import { GripVertical } from 'lucide-react';

interface RatingTableProps {
  items: Item[];
  onReorder: (items: Item[]) => void;
}

function SortableRow({ item, rank }: { item: Item; rank: number }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: item.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <tr
      ref={setNodeRef}
      style={style}
      className={`border-b border-gray-200 dark:border-gray-700 ${
        isDragging ? 'opacity-50 bg-accent-50 dark:bg-accent-900/20' : ''
      }`}
    >
      <td className="py-3 px-4">
        <button
          {...attributes}
          {...listeners}
          className="p-1 cursor-grab active:cursor-grabbing text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
        >
          <GripVertical className="w-5 h-5" />
        </button>
      </td>
      <td className="py-3 px-4 font-medium text-gray-900 dark:text-gray-100">
        {rank}
      </td>
      <td className="py-3 px-4 text-gray-900 dark:text-gray-100">{item.text}</td>
      <td className="py-3 px-4 text-accent-600 dark:text-accent-400 font-medium">
        {item.rating}
      </td>
      <td className="py-3 px-4 text-gray-500 dark:text-gray-400">
        {item.comparisonsCount}
      </td>
    </tr>
  );
}

export function RatingTable({ items, onReorder }: RatingTableProps) {
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const sortedItems = [...items].sort((a, b) => {
    if (a.comparisonsCount === 0 && b.comparisonsCount === 0) return 0;
    if (a.comparisonsCount === 0) return 1;
    if (b.comparisonsCount === 0) return -1;
    return b.rating - a.rating;
  });

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIndex = sortedItems.findIndex((i) => i.id === active.id);
    const newIndex = sortedItems.findIndex((i) => i.id === over.id);
    if (oldIndex === -1 || newIndex === -1) return;

    const reordered = arrayMove(sortedItems, oldIndex, newIndex);
    onReorder(reordered);
  };

  if (items.length === 0) {
    return (
      <p className="text-center text-gray-500 dark:text-gray-400 py-12">
        Нет элементов для отображения рейтинга
      </p>
    );
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <div className="overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-700 shadow">
        <table className="w-full">
          <thead className="bg-gray-50 dark:bg-gray-800">
            <tr>
              <th className="py-3 px-4 w-12"></th>
              <th className="py-3 px-4 text-left text-sm font-medium text-gray-500 dark:text-gray-400">
                #
              </th>
              <th className="py-3 px-4 text-left text-sm font-medium text-gray-500 dark:text-gray-400">
                Элемент
              </th>
              <th className="py-3 px-4 text-left text-sm font-medium text-gray-500 dark:text-gray-400">
                Рейтинг
              </th>
              <th className="py-3 px-4 text-left text-sm font-medium text-gray-500 dark:text-gray-400">
                Сравнений
              </th>
            </tr>
          </thead>
          <tbody className="bg-white dark:bg-gray-900">
            <SortableContext
              items={sortedItems.map((i) => i.id)}
              strategy={verticalListSortingStrategy}
            >
              {sortedItems.map((item, idx) => (
                <SortableRow key={item.id} item={item} rank={idx + 1} />
              ))}
            </SortableContext>
          </tbody>
        </table>
      </div>
    </DndContext>
  );
}
