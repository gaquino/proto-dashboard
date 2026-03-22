import { useState, useEffect } from 'react';
import { Clock, Users, ShoppingBag, TrendingUp } from 'lucide-react';
import { api } from '../../api';
import type { OperationsMetric } from '../../types';
import BusinessHoursCard from './BusinessHoursCard';

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  'Avg Wait Time': Clock,
  'Customers Served': Users,
  'Orders Completed': ShoppingBag,
  'Fulfillment Rate': TrendingUp,
};

export default function OperationsTab() {
  const [metrics, setMetrics] = useState<OperationsMetric[]>([]);

  useEffect(() => {
    api<OperationsMetric[]>('/api/operations/metrics').then(setMetrics);
  }, []);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((m) => {
          const Icon = iconMap[m.label] ?? Clock;
          return (
            <div key={m.label} className="bg-white rounded-xl border border-gray-200 p-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-emerald-50 rounded-lg">
                  <Icon size={20} className="text-emerald-600" />
                </div>
                <span className="text-xs text-gray-500 font-medium">{m.label}</span>
              </div>
              <p className="text-2xl font-bold text-gray-900">{m.value}</p>
              <p className={`text-xs mt-1 ${m.positive ? 'text-emerald-600' : 'text-red-500'}`}>{m.change} vs last period</p>
            </div>
          );
        })}
      </div>

      <div className="flex">
        <BusinessHoursCard />
      </div>
    </div>
  );
}
