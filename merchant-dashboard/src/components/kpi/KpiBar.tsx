import { useEffect } from 'react';
import { DndContext, closestCenter, PointerSensor, useSensor, useSensors, type DragEndEvent } from '@dnd-kit/core';
import { SortableContext, horizontalListSortingStrategy, arrayMove } from '@dnd-kit/sortable';
import { useDashboardStore } from '../../store/dashboardStore';
import TopCard from './TopCard';

export default function KpiBar() {
  const topCards = useDashboardStore((s) => s.topCards);
  const removeCard = useDashboardStore((s) => s.removeCard);
  const reorderCards = useDashboardStore((s) => s.reorderCards);
  const fetchKpis = useDashboardStore((s) => s.fetchKpis);

  useEffect(() => { fetchKpis(); }, [fetchKpis]);

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }));

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      const oldIndex = topCards.findIndex((c) => c.id === active.id);
      const newIndex = topCards.findIndex((c) => c.id === over.id);
      reorderCards(arrayMove(topCards, oldIndex, newIndex));
    }
  };

  if (topCards.length === 0) return null;

  return (
    <div className="px-6 py-3 bg-gray-50 border-b border-gray-200">
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={topCards.map((c) => c.id)} strategy={horizontalListSortingStrategy}>
          <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-1">
            {topCards.map((card) => (
              <TopCard key={card.id} card={card} onRemove={removeCard} />
            ))}
          </div>
        </SortableContext>
      </DndContext>
    </div>
  );
}
