import { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Store, Package, BarChart3, AlertTriangle, Sparkles, ArrowRight, type LucideIcon } from 'lucide-react';
import { api } from '../../api';
import { useDashboardStore } from '../../store/dashboardStore';
import type { SalesVelocityPoint, SalesMixItem, CashflowRow } from '../../types';

/* ---- AI Insights ---- */

interface Insight {
  icon: LucideIcon;
  title: string;
  text: string;
  question: string;
}

const insights: Insight[] = [
  {
    icon: Store,
    title: 'Online Ordering Trend',
    text: 'Coffee shops nearby with online ordering see 23% more revenue.',
    question: 'Tell me more about online ordering trends for coffee shops in my area and how it could impact my revenue',
  },
  {
    icon: Package,
    title: 'Seasonal Prep',
    text: "St. Patrick's Day in 7 days — last year sales jumped 40%. Coffee beans running low.",
    question: "What should I prepare for St. Patrick's Day based on last year's sales data and my current inventory levels?",
  },
  {
    icon: BarChart3,
    title: 'Above Average',
    text: 'Your avg order of $30.03 is 15% above similar businesses nearby.',
    question: 'How does my average order value and sales mix compare to similar coffee shops in my area?',
  },
  {
    icon: AlertTriangle,
    title: 'Inventory Alert',
    text: "Oat milk runs out in ~3 days at current pace. Reorders take 2 days.",
    question: 'Show me my inventory levels for items running low and suggest reorder quantities based on my sales velocity',
  },
];

/* ---- Component ---- */

export default function OverviewTab() {
  const [velocity, setVelocity] = useState<SalesVelocityPoint[]>([]);
  const [mix, setMix] = useState<SalesMixItem[]>([]);
  const [cashflow, setCashflow] = useState<CashflowRow[]>([]);
  const [distribution, setDistribution] = useState<SalesMixItem[]>([]);
  const setActiveTab = useDashboardStore((s) => s.setActiveTab);
  const addUserMessage = useDashboardStore((s) => s.addUserMessage);

  useEffect(() => {
    api<SalesVelocityPoint[]>('/api/sales/velocity').then(setVelocity);
    api<SalesMixItem[]>('/api/sales/mix').then(setMix);
    api<CashflowRow[]>('/api/finance/cashflow').then(setCashflow);
    api<SalesMixItem[]>('/api/sales/distribution').then(setDistribution);
  }, []);

  const handleInsight = (question: string) => {
    addUserMessage(question);
    setActiveTab('ai-assistant');
  };

  return (
    <div className="space-y-6">

      {/* ---- Smart Insights ---- */}
      <section>
        <div className="flex items-center gap-2 mb-3">
          <Sparkles size={15} className="text-purple" />
          <h3 className="text-xs font-bold uppercase tracking-wider text-purple">Smart Insights</h3>
          <span className="text-[10px] text-gray-400">Powered by AI</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {insights.map((insight, i) => (
            <button
              key={insight.title}
              onClick={() => handleInsight(insight.question)}
              style={{ animation: `task-slide-up 0.4s ease-out ${i * 0.08}s both` }}
              className="group flex flex-col p-4 bg-white rounded-xl border border-purple/15 text-left hover:shadow-lg hover:border-purple/30 hover:-translate-y-1 transition-all duration-200 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-purple/60 via-purple-light/40 to-transparent" />
              <div className="flex items-center gap-2 mb-2">
                <div className="p-1.5 bg-purple/10 rounded-lg">
                  <insight.icon size={14} className="text-purple" />
                </div>
                <span className="text-[11px] font-bold text-purple">{insight.title}</span>
              </div>
              <p className="text-xs text-gray-600 leading-relaxed flex-1">{insight.text}</p>
              <div className="flex items-center gap-1 mt-3 text-purple opacity-60 group-hover:opacity-100 transition-opacity">
                <span className="text-[10px] font-semibold">Ask AI</span>
                <ArrowRight size={10} className="group-hover:translate-x-0.5 transition-transform" />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* ---- Charts grid ---- */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sales Velocity */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">Sales Velocity</h3>
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={velocity}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="time" tick={{ fontSize: 11 }} stroke="#9CA3AF" />
              <YAxis tick={{ fontSize: 11 }} stroke="#9CA3AF" />
              <Tooltip />
              <Line type="monotone" dataKey="sales" stroke="#10B981" strokeWidth={2} dot={{ fill: '#10B981', r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Sales Mix */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">Sales Mix by Category</h3>
          <div className="flex items-center">
            <ResponsiveContainer width="50%" height={200}>
              <PieChart>
                <Pie data={mix} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value">
                  {mix.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-col gap-2">
              {mix.map((item) => (
                <div key={item.name} className="flex items-center gap-2 text-sm">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-gray-600">{item.name}</span>
                  <span className="font-medium text-gray-900">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Cashflow Analytics */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">Cashflow Analytics</h3>
          <div className="space-y-3">
            {cashflow.map((row) => (
              <div key={row.label} className={`flex justify-between items-center py-2 ${row.type === 'net' ? 'border-t border-gray-200 pt-3 font-semibold' : ''}`}>
                <span className="text-sm text-gray-600">{row.label}</span>
                <span className={`text-sm font-medium ${
                  row.type === 'outflow' ? 'text-red-500' :
                  row.type === 'net' ? 'text-emerald-600' :
                  'text-gray-900'
                }`}>{row.amount}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Distribution */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">Distribution</h3>
          <div className="flex items-center">
            <ResponsiveContainer width="50%" height={200}>
              <PieChart>
                <Pie data={distribution} cx="50%" cy="50%" outerRadius={80} dataKey="value">
                  {distribution.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-col gap-3">
              {distribution.map((item) => (
                <div key={item.name} className="flex items-center gap-2 text-sm">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-gray-600">{item.name}</span>
                  <span className="font-medium text-gray-900">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
