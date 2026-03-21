import { Pin, Check } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import type { PinnedChart } from '../../types';
import { useDashboardStore } from '../../store/dashboardStore';

const COLORS = ['#10B981', '#3B82F6', '#F59E0B', '#8B5CF6', '#EF4444'];

interface Props {
  chart: PinnedChart;
}

export default function ChatChartCard({ chart }: Props) {
  const topCards = useDashboardStore((s) => s.topCards);
  const addPinnedChart = useDashboardStore((s) => s.addPinnedChart);
  const isPinned = topCards.some((c) => c.id === chart.id);

  const renderChart = () => {
    switch (chart.type) {
      case 'line':
        return (
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={chart.data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="time" tick={{ fontSize: 10 }} stroke="#9CA3AF" />
              <YAxis tick={{ fontSize: 10 }} stroke="#9CA3AF" />
              <Tooltip />
              <Line type="monotone" dataKey="sales" stroke="#10B981" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        );
      case 'bar':
        return (
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={chart.data} layout="vertical" margin={{ left: 60 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis type="number" tick={{ fontSize: 10 }} stroke="#9CA3AF" />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 10 }} stroke="#9CA3AF" width={55} />
              <Tooltip formatter={(value: number) => `$${value.toFixed(2)}`} />
              <Bar dataKey="revenue" fill="#10B981" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        );
      case 'pie':
      case 'donut':
        return (
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie
                data={chart.data}
                cx="50%"
                cy="50%"
                innerRadius={chart.type === 'donut' ? 40 : 0}
                outerRadius={70}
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
    <div className="bg-white rounded-xl border border-gray-200 p-4 relative mt-2">
      <div className="flex items-center justify-between mb-2">
        <h4 className="text-xs font-semibold text-gray-700">{chart.title}</h4>
        <button
          onClick={() => !isPinned && addPinnedChart(chart)}
          className={`p-1.5 rounded-lg transition-colors ${
            isPinned
              ? 'bg-emerald-100 text-emerald-600'
              : 'bg-gray-100 text-gray-500 hover:bg-purple/10 hover:text-purple'
          }`}
          title={isPinned ? 'Already pinned' : 'Pin to dashboard'}
        >
          {isPinned ? <Check size={14} /> : <Pin size={14} />}
        </button>
      </div>
      {renderChart()}
    </div>
  );
}
