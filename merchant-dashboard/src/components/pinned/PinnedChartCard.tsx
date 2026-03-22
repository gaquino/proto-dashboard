import { X } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import type { PinnedChart } from '../../types';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

const COLORS = ['#10B981', '#3B82F6', '#F59E0B', '#8B5CF6', '#EF4444'];

interface Props {
  chart: PinnedChart;
  onRemove: (id: string) => void;
}

export default function PinnedChartCard({ chart, onRemove }: Props) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: chart.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const renderMiniChart = () => {
    switch (chart.type) {
      case 'line':
        return (
          <ResponsiveContainer width="100%" height={100}>
            <LineChart data={chart.data}>
              <XAxis dataKey="time" hide />
              <Tooltip />
              <Line type="monotone" dataKey="sales" stroke="#10B981" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        );
      case 'bar':
        return (
          <ResponsiveContainer width="100%" height={100}>
            <BarChart data={chart.data} layout="vertical" margin={{ left: 50 }}>
              <XAxis type="number" hide />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 9 }} width={45} hide />
              <Tooltip formatter={(value) => `$${Number(value).toFixed(2)}`} />
              <Bar dataKey="revenue" fill="#10B981" radius={[0, 3, 3, 0]} />
            </BarChart>
          </ResponsiveContainer>
        );
      case 'pie':
      case 'donut':
        return (
          <ResponsiveContainer width="100%" height={100}>
            <PieChart>
              <Pie
                data={chart.data}
                cx="50%"
                cy="50%"
                innerRadius={chart.type === 'donut' ? 20 : 0}
                outerRadius={40}
                dataKey="value"
              >
                {chart.data.map((entry, i) => (
                  <Cell key={i} fill={(entry as { color?: string }).color || COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        );
    }
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="bg-white rounded-xl border border-gray-200 p-3 min-w-[220px] w-[220px] flex-shrink-0 cursor-grab active:cursor-grabbing relative group"
    >
      <button
        onClick={(e) => { e.stopPropagation(); onRemove(chart.id); }}
        className="absolute top-2 right-2 p-1 bg-gray-100 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-100 hover:text-red-500 z-10"
      >
        <X size={12} />
      </button>
      <h4 className="text-xs font-semibold text-gray-700 mb-2 pr-6">{chart.title}</h4>
      {renderMiniChart()}
    </div>
  );
}
