import { useState } from 'react';
import { Building2, Phone, MapPin } from 'lucide-react';
import Modal from './Modal';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  onComplete: () => void;
}

const inputClass =
  'w-full mt-1.5 px-3.5 py-2.5 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 transition-colors placeholder:text-gray-300';

export default function ProfileModal({ isOpen, onClose, onComplete }: ProfileModalProps) {
  const [form, setForm] = useState({
    businessName: '',
    email: '',
    phone: '',
    street: '',
    city: '',
    state: '',
    zip: '',
  });

  const set = (field: string, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const handleSave = () => {
    onComplete();
    setForm({ businessName: '', email: '', phone: '', street: '', city: '', state: '', zip: '' });
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Complete Your Profile">
      <div className="p-6 space-y-6">

        {/* ---- Business details ---- */}
        <section>
          <div className="flex items-center gap-2 mb-3">
            <div className="p-1.5 rounded-lg bg-emerald-100">
              <Building2 size={14} className="text-emerald-600" />
            </div>
            <h4 className="text-sm font-semibold text-gray-800">Business Details</h4>
          </div>
          <div className="space-y-3">
            <div>
              <label className="text-xs text-gray-500 font-medium">Business Name</label>
              <input
                value={form.businessName}
                onChange={(e) => set('businessName', e.target.value)}
                placeholder="e.g. Bay Street Coffee"
                className={inputClass}
              />
            </div>
            <div>
              <label className="text-xs text-gray-500 font-medium">Email Address</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => set('email', e.target.value)}
                placeholder="owner@business.com"
                className={inputClass}
              />
            </div>
          </div>
        </section>

        <div className="border-t border-gray-100" />

        {/* ---- Contact ---- */}
        <section>
          <div className="flex items-center gap-2 mb-3">
            <div className="p-1.5 rounded-lg bg-emerald-100">
              <Phone size={14} className="text-emerald-600" />
            </div>
            <h4 className="text-sm font-semibold text-gray-800">Contact Number</h4>
          </div>
          <div>
            <label className="text-xs text-gray-500 font-medium">Phone Number</label>
            <div className="flex gap-2 mt-1.5">
              <div className="flex items-center px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-500 font-medium select-none">
                +1
              </div>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => set('phone', e.target.value)}
                placeholder="(555) 123-4567"
                className="flex-1 px-3.5 py-2.5 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 transition-colors placeholder:text-gray-300"
              />
            </div>
          </div>
        </section>

        <div className="border-t border-gray-100" />

        {/* ---- Address ---- */}
        <section>
          <div className="flex items-center gap-2 mb-3">
            <div className="p-1.5 rounded-lg bg-emerald-100">
              <MapPin size={14} className="text-emerald-600" />
            </div>
            <h4 className="text-sm font-semibold text-gray-800">Store Address</h4>
          </div>
          <div className="space-y-3">
            <div>
              <label className="text-xs text-gray-500 font-medium">Street Address</label>
              <input
                value={form.street}
                onChange={(e) => set('street', e.target.value)}
                placeholder="123 Main Street, Suite 100"
                className={inputClass}
              />
            </div>
            <div className="grid grid-cols-5 gap-3">
              <div className="col-span-2">
                <label className="text-xs text-gray-500 font-medium">City</label>
                <input
                  value={form.city}
                  onChange={(e) => set('city', e.target.value)}
                  placeholder="San Francisco"
                  className={inputClass}
                />
              </div>
              <div className="col-span-1">
                <label className="text-xs text-gray-500 font-medium">State</label>
                <input
                  value={form.state}
                  onChange={(e) => set('state', e.target.value)}
                  placeholder="CA"
                  maxLength={2}
                  className={inputClass}
                />
              </div>
              <div className="col-span-2">
                <label className="text-xs text-gray-500 font-medium">ZIP Code</label>
                <input
                  value={form.zip}
                  onChange={(e) => set('zip', e.target.value)}
                  placeholder="94102"
                  className={inputClass}
                />
              </div>
            </div>
          </div>
        </section>

        {/* ---- Submit ---- */}
        <button
          onClick={handleSave}
          className="w-full py-3 bg-emerald-600 text-white rounded-xl font-semibold hover:bg-emerald-700 transition-colors"
        >
          Save Profile
        </button>
      </div>
    </Modal>
  );
}
