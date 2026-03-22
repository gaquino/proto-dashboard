import { TrendingUp, TrendingDown, Minus, DollarSign, CreditCard, Tag, RotateCcw, Receipt, ShoppingCart } from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';
import type { KpiMetric } from '../../types';

const iconMap: Record<string, typeof DollarSign> = {
  'Gross Sales': DollarSign,
  'Net Sales': CreditCard,
  'Discounts': Tag,
  'Refunds': RotateCcw,
  'Taxes': Receipt,
  'Avg Order': ShoppingCart,
};

// Mini sparkline data per KPI for visual interest
const sparklines: Record<string, number[]> = {
  'Gross Sales': [30, 45, 38, 52, 48, 62, 58, 70, 65, 78, 82, 90],
  'Net Sales': [28, 42, 35, 50, 46, 58, 55, 66, 62, 74, 78, 85],
  'Discounts': [5, 3, 6, 4, 7, 3, 5, 4, 6, 3, 4, 5],
  'Refunds': [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  'Taxes': [4, 6, 5, 7, 6, 8, 7, 9, 8, 10, 11, 12],
  'Avg Order': [25, 28, 27, 30, 29, 31, 28, 32, 30, 33, 31, 30],
};

export default function KpiCard({ label, value, change, changeType }: KpiMetric) {
  const Icon = iconMap[label] || DollarSign;
  const data = (sparklines[label] || []).map((v, i) => ({ i, v }));
  const sparkColor = changeType === 'negative' ? '#EF4444' : '#10B981';

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-3 min-w-[220px] w-[220px] flex-shrink-0 relative">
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
    </div>
  );
}
