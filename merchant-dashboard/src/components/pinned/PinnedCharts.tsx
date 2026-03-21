import { DndContext, closestCenter, PointerSensor, useSensor, useSensors, type DragEndEvent } from '@dnd-kit/core';
import { SortableContext, horizontalListSortingStrategy, arrayMove } from '@dnd-kit/sortable';
import { useDashboardStore } from '../../store/dashboardStore';
import PinnedChartCard from './PinnedChartCard';

export default function PinnedCharts() {
  const pinnedCharts = useDashboardStore((s) => s.pinnedCharts);
  const removePinnedChart = useDashboardStore((s) => s.removePinnedChart);
  const reorderPinnedCharts = useDashboardStore((s) => s.reorderPinnedCharts);

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }));

  if (pinnedCharts.length === 0) return null;

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      const oldIndex = pinnedCharts.findIndex((c) => c.id === active.id);
      const newIndex = pinnedCharts.findIndex((c) => c.id === over.id);
      reorderPinnedCharts(arrayMove(pinnedCharts, oldIndex, newIndex));
    }
  };

  return (
    <div className="px-6 py-3 bg-gray-50 border-b border-gray-200">
      <p className="text-xs text-gray-500 font-medium mb-2">Pinned Charts</p>
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={pinnedCharts.map((c) => c.id)} strategy={horizontalListSortingStrategy}>
          <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-1">
            {pinnedCharts.map((chart) => (
              <PinnedChartCard key={chart.id} chart={chart} onRemove={removePinnedChart} />
            ))}
          </div>
        </SortableContext>
      </DndContext>
    </div>
  );
}
