import { useState } from 'react';
import { Plus, Trash2, ArrowLeft, Package, Check } from 'lucide-react';
import Modal from './Modal';

interface InventoryItem {
  id: string;
  name: string;
  quantity: number;
  price: number;
}

interface InventoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onComplete: () => void;
}

export default function InventoryModal({
  isOpen,
  onClose,
  onComplete,
}: InventoryModalProps) {
  const [items, setItems] = useState<InventoryItem[]>([]);
  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState('');
  const [price, setPrice] = useState('');
  const [view, setView] = useState<'add' | 'review'>('add');

  const addItem = () => {
    if (!name.trim() || !quantity || !price) return;
    setItems((prev) => [
      ...prev,
      {
        id: `item-${Date.now()}`,
        name: name.trim(),
        quantity: parseInt(quantity),
        price: parseFloat(price),
      },
    ]);
    setName('');
    setQuantity('');
    setPrice('');
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  const totalValue = items.reduce((sum, i) => sum + i.quantity * i.price, 0);

  const handleSave = () => {
    onComplete();
    setItems([]);
    setView('add');
  };

  const handleClose = () => {
    onClose();
    setView('add');
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Build Your Inventory" wide>
      {view === 'add' ? (
        <div className="flex min-h-[28rem]">
          {/* Left: Form */}
          <div className="w-1/2 p-6 border-r border-gray-100">
            <h4 className="text-sm font-semibold text-gray-700 mb-4">Add Item</h4>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-gray-500 font-medium">
                  Item Name
                </label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && addItem()}
                  placeholder="e.g. Iced Latte"
                  className="w-full mt-1 px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-gray-500 font-medium">
                    Quantity
                  </label>
                  <input
                    type="number"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    placeholder="0"
                    min="1"
                    className="w-full mt-1 px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400"
                  />
                </div>
                <div>
                  <label className="text-xs text-gray-500 font-medium">
                    Price ($)
                  </label>
                  <input
                    type="number"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="0.00"
                    step="0.01"
                    min="0"
                    className="w-full mt-1 px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400"
                  />
                </div>
              </div>
              <button
                onClick={addItem}
                disabled={!name.trim() || !quantity || !price}
                className="w-full flex items-center justify-center gap-2 py-2.5 bg-emerald-600 text-white rounded-xl text-sm font-semibold hover:bg-emerald-700 disabled:opacity-40 transition-colors"
              >
                <Plus size={15} /> Add Item
              </button>
            </div>
          </div>

          {/* Right: Item List */}
          <div className="w-1/2 p-6 flex flex-col">
            <h4 className="text-sm font-semibold text-gray-700 mb-4">
              Items Added{' '}
              <span className="text-gray-400 font-normal">({items.length})</span>
            </h4>
            {items.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-gray-300">
                <Package size={32} className="mb-2 opacity-60" />
                <p className="text-xs">Items will appear here</p>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto space-y-2 mb-4">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                    >
                      <div>
                        <p className="text-sm font-medium text-gray-800">
                          {item.name}
                        </p>
                        <p className="text-xs text-gray-500">
                          Qty: {item.quantity} &times; ${item.price.toFixed(2)}
                        </p>
                      </div>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="p-1.5 text-gray-300 hover:text-red-500 transition-colors"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => setView('review')}
                  className="w-full py-2.5 bg-emerald-600 text-white rounded-xl text-sm font-semibold hover:bg-emerald-700 transition-colors"
                >
                  Review & Save
                </button>
              </>
            )}
          </div>
        </div>
      ) : (
        <div className="p-6">
          <button
            onClick={() => setView('add')}
            className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 mb-4"
          >
            <ArrowLeft size={14} /> Back to editing
          </button>
          <h3 className="text-lg font-display font-semibold text-gray-900 mb-4">
            Review Your Inventory
          </h3>
          <div className="overflow-x-auto mb-6">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-2 px-3 text-gray-500 font-medium">
                    Item
                  </th>
                  <th className="text-right py-2 px-3 text-gray-500 font-medium">
                    Qty
                  </th>
                  <th className="text-right py-2 px-3 text-gray-500 font-medium">
                    Price
                  </th>
                  <th className="text-right py-2 px-3 text-gray-500 font-medium">
                    Total
                  </th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.id} className="border-b border-gray-100">
                    <td className="py-2.5 px-3 text-gray-900">{item.name}</td>
                    <td className="py-2.5 px-3 text-right text-gray-600">
                      {item.quantity}
                    </td>
                    <td className="py-2.5 px-3 text-right text-gray-600">
                      ${item.price.toFixed(2)}
                    </td>
                    <td className="py-2.5 px-3 text-right font-medium text-gray-900">
                      ${(item.quantity * item.price).toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t-2 border-gray-200">
                  <td
                    colSpan={3}
                    className="py-3 px-3 text-right font-semibold text-gray-700"
                  >
                    Total Value
                  </td>
                  <td className="py-3 px-3 text-right font-bold text-emerald-600">
                    ${totalValue.toFixed(2)}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => setView('add')}
              className="flex-1 py-2.5 border border-gray-200 text-gray-600 rounded-xl text-sm font-medium hover:bg-gray-50 transition-colors"
            >
              Edit Items
            </button>
            <button
              onClick={handleSave}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-emerald-600 text-white rounded-xl text-sm font-semibold hover:bg-emerald-700 transition-colors"
            >
              <Check size={15} /> Save Inventory
            </button>
          </div>
        </div>
      )}
    </Modal>
  );
}
