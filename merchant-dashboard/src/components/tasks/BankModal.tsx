import { Landmark, ShieldCheck } from 'lucide-react';
import Modal from './Modal';

interface BankModalProps {
  isOpen: boolean;
  onClose: () => void;
  onComplete: () => void;
}

export default function BankModal({ isOpen, onClose, onComplete }: BankModalProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Verify Bank Account">
      <div className="p-6">

        {/* Bank details card */}
        <div className="bg-gray-50 rounded-xl p-5 mb-5">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2.5 rounded-xl bg-white border border-gray-200 shadow-sm">
              <Landmark size={20} className="text-gray-700" />
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-900">
                Chase Business Checking
              </p>
              <p className="text-xs text-gray-500">Account ending in ****4892</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-[11px] text-gray-400 uppercase font-medium tracking-wide">
                Routing
              </p>
              <p className="text-sm font-medium text-gray-800 mt-0.5">
                ****6789
              </p>
            </div>
            <div>
              <p className="text-[11px] text-gray-400 uppercase font-medium tracking-wide">
                Account Type
              </p>
              <p className="text-sm font-medium text-gray-800 mt-0.5">
                Business Checking
              </p>
            </div>
          </div>
        </div>

        {/* Info note */}
        <div className="flex items-start gap-2.5 bg-emerald-50 border border-emerald-200/60 rounded-lg px-4 py-3 mb-6">
          <ShieldCheck size={16} className="text-emerald-600 mt-0.5 flex-shrink-0" />
          <p className="text-xs text-emerald-800 leading-relaxed">
            Two micro-deposits (under $0.10 each) will be sent within 1-2 business days
            to verify ownership. Your daily payouts will be deposited to this account.
          </p>
        </div>

        <button
          onClick={onComplete}
          className="w-full py-3 bg-emerald-600 text-white rounded-xl font-semibold hover:bg-emerald-700 transition-colors"
        >
          Confirm & Verify
        </button>
      </div>
    </Modal>
  );
}
