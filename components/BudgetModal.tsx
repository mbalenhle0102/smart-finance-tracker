
import React, { useState } from 'react';
import { Budget } from '../types';
import { CATEGORIES } from '../constants';

interface BudgetModalProps {
  budget?: Budget;
  onClose: () => void;
  onSave: (budget: Budget) => void;
  onDelete?: (id: string) => void;
}

const BudgetModal: React.FC<BudgetModalProps> = ({ budget, onClose, onSave, onDelete }) => {
  const [formData, setFormData] = useState<Partial<Budget>>(
    budget || { category: CATEGORIES[0], limit: 0, spent: 0 }
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.category && formData.limit !== undefined) {
      onSave({
        id: budget?.id || Math.random().toString(36).substr(2, 9),
        category: formData.category,
        limit: Number(formData.limit),
        spent: Number(formData.spent || 0),
      } as Budget);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
      <div className="bg-slate-800 border border-slate-700 w-full max-w-md rounded-2xl shadow-2xl animate-in fade-in zoom-in duration-200">
        <div className="p-6 border-b border-slate-700 flex justify-between items-center">
          <h3 className="text-xl font-bold text-white">{budget ? 'Edit Budget' : 'Add New Budget'}</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-white transition">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-1">Category</label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2 text-white focus:ring-2 focus:ring-teal-500 outline-none transition"
            >
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-400 mb-1">Monthly Limit</label>
            <input
              type="number"
              value={formData.limit}
              onChange={(e) => setFormData({ ...formData, limit: Number(e.target.value) })}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2 text-white focus:ring-2 focus:ring-teal-500 outline-none transition"
              placeholder="e.g. 500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-400 mb-1">Spent So Far (Optional)</label>
            <input
              type="number"
              value={formData.spent}
              onChange={(e) => setFormData({ ...formData, spent: Number(e.target.value) })}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2 text-white focus:ring-2 focus:ring-teal-500 outline-none transition"
              placeholder="e.g. 150"
            />
          </div>

          <div className="pt-4 flex gap-3">
            {budget && onDelete && (
              <button
                type="button"
                onClick={() => onDelete(budget.id)}
                className="flex-1 px-4 py-2 border border-red-500/50 text-red-400 rounded-xl hover:bg-red-500/10 transition font-medium"
              >
                Delete
              </button>
            )}
            <button
              type="submit"
              className="flex-[2] px-4 py-2 bg-teal-500 text-white rounded-xl hover:bg-teal-400 transition font-bold"
            >
              {budget ? 'Save Changes' : 'Create Budget'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BudgetModal;
