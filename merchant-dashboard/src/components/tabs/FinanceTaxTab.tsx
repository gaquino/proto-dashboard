import { useState, useEffect } from 'react';
import { Receipt, FileText } from 'lucide-react';
import { api } from '../../api';
import type { TaxItem } from '../../types';

export default function FinanceTaxTab() {
  const [taxData, setTaxData] = useState<TaxItem[]>([]);

  useEffect(() => {
    api<TaxItem[]>('/api/finance/tax').then(setTaxData);
  }, []);

  const totalTax = taxData.reduce((sum, t) => sum + t.amount, 0);

  return (
    <div className="space-y-6">
      {/* Tax Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {taxData.map((tax) => (
          <div key={tax.name} className="bg-white rounded-xl border border-gray-200 p-5">
            <div className="flex items-center gap-2 mb-3">
              <div className="p-2 bg-purple/10 rounded-lg">
                <Receipt size={18} className="text-purple" />
              </div>
              <span className="text-xs text-gray-500 font-medium">{tax.name}</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">${tax.amount.toFixed(2)}</p>
            <div className="mt-3">
              <div className="flex justify-between text-xs text-gray-500 mb-1">
                <span>{tax.percentage}% of total</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2">
                <div
                  className="bg-purple h-2 rounded-full transition-all"
                  style={{ width: `${tax.percentage}%` }}
                />
              </div>
            </div>
          </div>
        ))}

        {/* Total Tax */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <div className="flex items-center gap-2 mb-3">
            <div className="p-2 bg-emerald-50 rounded-lg">
              <Receipt size={18} className="text-emerald-600" />
            </div>
            <span className="text-xs text-gray-500 font-medium">Total Tax Collected</span>
          </div>
          <p className="text-2xl font-bold text-emerald-600">${totalTax.toFixed(2)}</p>
          <p className="text-xs text-gray-500 mt-2">Combined sales & state tax</p>
        </div>
      </div>

      {/* Close Out Batch History */}
      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-gray-900">Close Out Batch History</h3>
        </div>
        <div className="flex flex-col items-center justify-center py-12 text-gray-400">
          <FileText size={40} className="mb-3 opacity-50" />
          <p className="text-sm font-medium">No batch history yet</p>
          <p className="text-xs mt-1">Close out batches will appear here</p>
        </div>
      </div>
    </div>
  );
}
