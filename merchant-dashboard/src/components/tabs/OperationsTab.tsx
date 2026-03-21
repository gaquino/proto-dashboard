import { Clock, Users, ShoppingBag, TrendingUp } from 'lucide-react';
import BusinessHoursCard from './BusinessHoursCard';

const metrics = [
  { icon: Clock, label: 'Avg Wait Time', value: '4.2 min', change: '-12%', positive: true },
  { icon: Users, label: 'Customers Served', value: '21', change: '+8%', positive: true },
  { icon: ShoppingBag, label: 'Orders Completed', value: '21', change: '+5%', positive: true },
  { icon: TrendingUp, label: 'Fulfillment Rate', value: '100%', change: '0%', positive: true },
];

export default function OperationsTab() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((m) => (
          <div key={m.label} className="bg-white rounded-xl border border-gray-200 p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-emerald-50 rounded-lg">
                <m.icon size={20} className="text-emerald-600" />
              </div>
              <span className="text-xs text-gray-500 font-medium">{m.label}</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">{m.value}</p>
            <p className={`text-xs mt-1 ${m.positive ? 'text-emerald-600' : 'text-red-500'}`}>{m.change} vs last period</p>
          </div>
        ))}
      </div>

      <div className="flex">
        <BusinessHoursCard />
      </div>
    </div>
  );
}
