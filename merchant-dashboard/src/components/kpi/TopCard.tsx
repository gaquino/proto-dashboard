import { X, TrendingUp, TrendingDown, Minus, DollarSign, CreditCard, Tag, RotateCcw, Receipt, ShoppingCart, AlertTriangle } from 'lucide-react';
import { AreaChart, Area, LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import type { DashboardCard } from '../../types';

const COLORS = ['#10B981', '#3B82F6', '#F59E0B', '#8B5CF6', '#EF4444'];

const iconMap: Record<string, typeof DollarSign> = {
  'Gross Sales': DollarSign,
  'Net Sales': CreditCard,
  'Discounts': Tag,
  'Refunds': RotateCcw,
  'Taxes': Receipt,
  'Avg Order': ShoppingCart,
  'Disputes': AlertTriangle,
};

const sparklines: Record<string, number[]> = {
  'Gross Sales': [30, 45, 38, 52, 48, 62, 58, 70, 65, 78, 82, 90],
  'Net Sales': [28, 42, 35, 50, 46, 58, 55, 66, 62, 74, 78, 85],
  'Discounts': [5, 3, 6, 4, 7, 3, 5, 4, 6, 3, 4, 5],
  'Refunds': [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  'Taxes': [4, 6, 5, 7, 6, 8, 7, 9, 8, 10, 11, 12],
  'Avg Order': [25, 28, 27, 30, 29, 31, 28, 32, 30, 33, 31, 30],
  'Disputes': [0, 1, 0, 0, 1, 0, 2, 1, 0, 1, 2, 3],
};

interface Props {
  card: DashboardCard;
  onRemove: (id: string) => void;
}

function KpiContent({ card }: { card: DashboardCard & { kind: 'kpi' } }) {
  const { label, value, change, changeType } = card.kpi;
  const Icon = iconMap[label] || DollarSign;
  const data = (sparklines[label] || []).map((v, i) => ({ i, v }));
  const sparkColor = changeType === 'negative' ? '#EF4444' : '#10B981';

  return (
    <>
      <div className="flex items-center gap-2 mb-1">
        <div className={`p-1.5 rounded-lg ${changeType === 'negative' ? 'bg-red-50' : 'bg-emerald-50'}`}>
          <Icon size={14} className={changeType === 'negative' ? 'text-red-500' : 'text-emerald-600'} />
        </div>
        <span className="text-xs text-gray-500 font-medium">{label}</span>
      </div>
      <div className="flex items-end justify-between">
        <div>
          <p className="text-lg font-bold text-gray-900">{value}</p>
          {change && (
            <div className={`flex items-center gap-1 text-xs font-medium ${
              changeType === 'positive' ? 'text-emerald-600' :
              changeType === 'negative' ? 'text-red-500' :
              'text-gray-400'
            }`}>
              {changeType === 'positive' && <TrendingUp size={11} />}
              {changeType === 'negative' && <TrendingDown size={11} />}
              {changeType === 'neutral' && <Minus size={11} />}
              {change}
            </div>
          )}
        </div>
      </div>
      <div className="mt-1">
        <ResponsiveContainer width="100%" height={50}>
          <AreaChart data={data}>
            <defs>
              <linearGradient id={`grad-${label}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={sparkColor} stopOpacity={0.2} />
                <stop offset="100%" stopColor={sparkColor} stopOpacity={0} />
              </linearGradient>
            </defs>
            <Area type="monotone" dataKey="v" stroke={sparkColor} strokeWidth={1.5} fill={`url(#grad-${label})`} dot={false} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </>
  );
}

function ChartContent({ card }: { card: DashboardCard & { kind: 'chart' } }) {
  const { chart } = card;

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
    <>
      <h4 className="text-xs font-semibold text-gray-700 mb-2 pr-6">{chart.title}</h4>
      {renderMiniChart()}
    </>
  );
}

export default function TopCard({ card, onRemove }: Props) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: card.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="bg-white rounded-xl border border-gray-200 shadow-sm p-3 min-w-[220px] w-[220px] flex-shrink-0 cursor-grab active:cursor-grabbing relative group"
    >
      <button
        onClick={(e) => { e.stopPropagation(); onRemove(card.id); }}
        className="absolute top-2 right-2 p-1 bg-gray-100 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-100 hover:text-red-500 z-10"
      >
        <X size={12} />
      </button>
      {card.kind === 'kpi' ? <KpiContent card={card} /> : <ChartContent card={card} />}
    </div>
  );
}
