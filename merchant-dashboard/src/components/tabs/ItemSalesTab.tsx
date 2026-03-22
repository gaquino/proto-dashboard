import { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { api } from '../../api';
import type { TopItem, SalesMixItem } from '../../types';

export default function ItemSalesTab() {
  const [topItems, setTopItems] = useState<TopItem[]>([]);
  const [revenueClass, setRevenueClass] = useState<SalesMixItem[]>([]);

  useEffect(() => {
    api<TopItem[]>('/api/items/top').then(setTopItems);
    api<SalesMixItem[]>('/api/items/revenue-class').then(setRevenueClass);
  }, []);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Items by Revenue */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">Top Items by Revenue</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={topItems} layout="vertical" margin={{ left: 80 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis type="number" tick={{ fontSize: 11 }} stroke="#9CA3AF" />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 11 }} stroke="#9CA3AF" width={75} />
              <Tooltip formatter={(value) => `$${Number(value).toFixed(2)}`} />
              <Bar dataKey="revenue" fill="#10B981" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Revenue Class Distribution */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">Revenue Class Distribution</h3>
          <div className="flex items-center">
            <ResponsiveContainer width="55%" height={240}>
              <PieChart>
                <Pie data={revenueClass} cx="50%" cy="50%" outerRadius={90} dataKey="value">
                  {revenueClass.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `$${Number(value).toFixed(2)}`} />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-col gap-3">
              {revenueClass.map((item) => (
                <div key={item.name} className="flex items-center gap-2 text-sm">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-gray-600">{item.name}</span>
                  <span className="font-medium text-gray-900">${item.value.toFixed(2)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Items Table */}
      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <h3 className="text-sm font-semibold text-gray-900 mb-4">Items Detail</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-2 px-3 text-gray-500 font-medium">Item</th>
                <th className="text-right py-2 px-3 text-gray-500 font-medium">Quantity</th>
                <th className="text-right py-2 px-3 text-gray-500 font-medium">Revenue</th>
              </tr>
            </thead>
            <tbody>
              {topItems.map((item) => (
                <tr key={item.name} className="border-b border-gray-100">
                  <td className="py-2.5 px-3 text-gray-900">{item.name}</td>
                  <td className="py-2.5 px-3 text-right text-gray-600">{item.quantity}</td>
                  <td className="py-2.5 px-3 text-right font-medium text-gray-900">${item.revenue.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
