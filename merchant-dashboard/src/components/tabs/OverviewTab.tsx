import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { salesVelocityData, salesMixData, cashflowData, distributionData } from '../../data/mockData';

export default function OverviewTab() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Sales Velocity */}
      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <h3 className="text-sm font-semibold text-gray-900 mb-4">Sales Velocity (Mocked Trend)</h3>
        <ResponsiveContainer width="100%" height={240}>
          <LineChart data={salesVelocityData}>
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
              <Pie data={salesMixData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value">
                {salesMixData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-col gap-2">
            {salesMixData.map((item) => (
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
          {cashflowData.map((row) => (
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
              <Pie data={distributionData} cx="50%" cy="50%" outerRadius={80} dataKey="value">
                {distributionData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-col gap-3">
            {distributionData.map((item) => (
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
  );
}
