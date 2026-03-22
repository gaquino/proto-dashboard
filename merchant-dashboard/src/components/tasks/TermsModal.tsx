import { useState } from 'react';
import Modal from './Modal';

interface TermsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onComplete: () => void;
}

export default function TermsModal({ isOpen, onClose, onComplete }: TermsModalProps) {
  const [agreed, setAgreed] = useState(false);

  const handleAccept = () => {
    onComplete();
    setAgreed(false);
  };

  const handleClose = () => {
    onClose();
    setAgreed(false);
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Terms of Service">
      <div className="p-6">

        {/* Scrollable terms */}
        <div className="h-72 overflow-y-auto bg-gray-50 rounded-xl p-5 mb-5 text-xs text-gray-600 leading-relaxed space-y-3 border border-gray-200">
          <h4 className="text-sm font-semibold text-gray-800">
            Payment Processing Agreement
          </h4>
          <p>
            This Payment Processing Agreement ("Agreement") governs your use of payment
            processing services. By accepting these terms, you agree to the conditions
            outlined below for accepting credit card, debit card, and other electronic
            payment methods at your place of business.
          </p>
          <h5 className="font-semibold text-gray-700 pt-2">1. Service Description</h5>
          <p>
            We provide payment processing services that enable you to accept various
            forms of electronic payment from your customers. This includes point-of-sale
            transactions, online payments, and mobile payments where applicable under
            your selected plan.
          </p>
          <h5 className="font-semibold text-gray-700 pt-2">2. Fees & Settlement</h5>
          <p>
            Processing fees are deducted from each transaction at the rates specified in
            your plan. Funds are settled to your verified bank account within 1-2
            business days. A detailed breakdown of fees is available in your dashboard
            under Finance & Tax.
          </p>
          <h5 className="font-semibold text-gray-700 pt-2">3. Chargebacks & Disputes</h5>
          <p>
            You are responsible for responding to chargebacks within the timeframe
            specified by the card network. We provide tools and notifications to help you
            manage disputes effectively. Excessive chargeback ratios may result in
            additional review.
          </p>
          <h5 className="font-semibold text-gray-700 pt-2">4. Data Security</h5>
          <p>
            You agree to maintain PCI DSS compliance standards as applicable to your
            business. Cardholder data must be handled in accordance with industry
            standards. We provide end-to-end encryption for all transactions processed
            through our platform.
          </p>
          <h5 className="font-semibold text-gray-700 pt-2">5. Termination</h5>
          <p>
            Either party may terminate this agreement with 30 days written notice.
            Outstanding fees and obligations survive termination. Upon termination, we
            will complete settlement of any pending transactions.
          </p>
        </div>

        {/* Checkbox */}
        <label className="flex items-start gap-3 mb-5 cursor-pointer group">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
            className="mt-0.5 w-4 h-4 rounded border-gray-300 text-emerald-500 focus:ring-emerald-400 accent-emerald-500"
          />
          <span className="text-sm text-gray-700 leading-snug">
            I have read and agree to the Payment Processing Agreement and understand
            the fees, obligations, and terms described above.
          </span>
        </label>

        <button
          onClick={handleAccept}
          disabled={!agreed}
          className="w-full py-3 bg-emerald-600 text-white rounded-xl font-semibold hover:bg-emerald-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          Accept Terms
        </button>
      </div>
    </Modal>
  );
}
