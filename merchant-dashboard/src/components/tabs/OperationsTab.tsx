import { useState, useEffect } from 'react';
import {
  ShoppingBag,
  TrendingUp,
  DollarSign,
  UserCheck,
  Users,
  type LucideIcon,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { api } from '../../api';
import type { OperationsMetric } from '../../types';
import BusinessHoursCard from './BusinessHoursCard';

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const iconMap: Record<string, LucideIcon> = {
  'Orders Completed': ShoppingBag,
  'Fulfillment Rate': TrendingUp,
  'Avg Spent': DollarSign,
  'Total Customers': UserCheck,
};

const keepMetrics = new Set(['Orders Completed', 'Fulfillment Rate']);

const extraMetrics: OperationsMetric[] = [
  { label: 'Avg Spent', value: '$30.03', change: '+3.4%', positive: true },
  { label: 'Total Customers', value: '847', change: '+12%', positive: true },
];

const weeklySales = [
  { day: 'Mon', revenue: 480 },
  { day: 'Tue', revenue: 520 },
  { day: 'Wed', revenue: 610 },
  { day: 'Thu', revenue: 580 },
  { day: 'Fri', revenue: 720 },
  { day: 'Sat', revenue: 850 },
  { day: 'Sun', revenue: 0 },
];

const profitData = [
  { day: 'Mon', revenue: 480, cost: 182 },
  { day: 'Tue', revenue: 520, cost: 198 },
  { day: 'Wed', revenue: 610, cost: 232 },
  { day: 'Thu', revenue: 580, cost: 220 },
  { day: 'Fri', revenue: 720, cost: 274 },
  { day: 'Sat', revenue: 850, cost: 323 },
  { day: 'Sun', revenue: 0, cost: 0 },
];

const todayTeam = [
  { name: 'Sarah Chen', initials: 'SC', role: 'Manager', clockIn: '8:00 AM', status: 'active' as const },
  { name: 'Mike Torres', initials: 'MT', role: 'Barista', clockIn: '9:00 AM', status: 'active' as const },
  { name: 'Ava Patel', initials: 'AP', role: 'Barista', clockIn: '9:00 AM', status: 'break' as const },
  { name: 'James Kim', initials: 'JK', role: 'Cashier', clockIn: '11:00 AM', status: 'active' as const },
];

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export default function OperationsTab() {
  const [metrics, setMetrics] = useState<OperationsMetric[]>([]);

  useEffect(() => {
    api<OperationsMetric[]>('/api/operations/metrics').then((data) => {
      const filtered = data.filter((m) => keepMetrics.has(m.label));
      setMetrics([...filtered, ...extraMetrics]);
    });
  }, []);

  return (
    <div className="space-y-6">

      {/* ---- Metrics (4 cards) ---- */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {metrics.map((m) => {
          const Icon = iconMap[m.label] ?? ShoppingBag;
          return (
            <div key={m.label} className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-emerald-50 rounded-lg">
                  <Icon size={18} className="text-emerald-600" />
                </div>
                <span className="text-xs text-gray-500 font-medium">{m.label}</span>
              </div>
              <p className="text-2xl font-bold text-gray-900">{m.value}</p>
              <p className={`text-xs mt-1 ${m.positive ? 'text-emerald-600' : 'text-red-500'}`}>
                {m.change} vs last period
              </p>
            </div>
          );
        })}
      </div>

      {/* ---- Charts ---- */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">Sales This Week</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={weeklySales}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E7E5E4" />
              <XAxis dataKey="day" tick={{ fontSize: 11 }} stroke="#A8A29E" />
              <YAxis tick={{ fontSize: 11 }} stroke="#A8A29E" tickFormatter={(v) => `$${v}`} />
              <Tooltip formatter={(value) => `$${Number(value).toFixed(0)}`} />
              <Bar dataKey="revenue" fill="#10B981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">Gross Profit</h3>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={profitData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E7E5E4" />
              <XAxis dataKey="day" tick={{ fontSize: 11 }} stroke="#A8A29E" />
              <YAxis tick={{ fontSize: 11 }} stroke="#A8A29E" tickFormatter={(v) => `$${v}`} />
              <Tooltip formatter={(value) => `$${Number(value).toFixed(0)}`} />
              <defs>
                <linearGradient id="profitGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10B981" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#10B981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <Area type="monotone" dataKey="revenue" stroke="#10B981" strokeWidth={2} fill="url(#profitGrad)" />
              <Area type="monotone" dataKey="cost" stroke="#EF4444" strokeWidth={1.5} fill="none" strokeDasharray="4 4" />
            </AreaChart>
          </ResponsiveContainer>
          <div className="flex items-center gap-4 mt-2">
            <div className="flex items-center gap-1.5 text-xs text-gray-500">
              <div className="w-3 h-0.5 bg-emerald-500 rounded" /> Revenue
            </div>
            <div className="flex items-center gap-1.5 text-xs text-gray-500">
              <div className="w-3 h-0.5 border-t-2 border-dashed border-red-400" /> Costs
            </div>
          </div>
        </div>
      </div>

      {/* ---- People + Hours ---- */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
          <div className="flex items-center gap-2 mb-4">
            <div className="p-2 bg-emerald-50 rounded-lg">
              <Users size={16} className="text-emerald-600" />
            </div>
            <h3 className="text-sm font-semibold text-gray-900">Who's Working Today</h3>
            <span className="ml-auto text-xs text-gray-400">{todayTeam.length} on shift</span>
          </div>
          <div className="space-y-3">
            {todayTeam.map((emp) => (
              <div key={emp.name} className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-emerald-100 flex items-center justify-center text-xs font-bold text-emerald-700">
                  {emp.initials}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900">{emp.name}</p>
                  <p className="text-xs text-gray-500">{emp.role} · Clocked in {emp.clockIn}</p>
                </div>
                <div className="flex items-center gap-1.5 flex-shrink-0">
                  <div className={`w-2 h-2 rounded-full ${emp.status === 'active' ? 'bg-emerald-500' : 'bg-amber-400'}`} />
                  <span className={`text-xs capitalize ${emp.status === 'active' ? 'text-emerald-600' : 'text-amber-600'}`}>
                    {emp.status === 'break' ? 'On break' : 'Active'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <BusinessHoursCard />
      </div>
    </div>
  );
}
