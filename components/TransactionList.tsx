
import React from 'react';
import { Transaction, Currency } from '../types';
import { formatCurrency } from '../utils/financeUtils';

interface TransactionListProps {
  transactions: Transaction[];
  currency: Currency;
}

const TransactionList: React.FC<TransactionListProps> = ({ transactions, currency }) => {
  const sortedTransactions = [...transactions].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="bg-slate-800 rounded-3xl border border-slate-700 shadow-2xl overflow-hidden">
      <div className="p-8 border-b border-slate-700 flex items-center justify-between bg-slate-800/50">
        <h3 className="text-lg font-black uppercase tracking-tighter">Live Transaction Feed</h3>
        <div className="flex gap-2">
          <button className="px-3 py-1 text-[10px] font-bold bg-slate-900 border border-slate-700 rounded-lg hover:bg-slate-700 transition">Filter</button>
          <button className="px-3 py-1 text-[10px] font-bold bg-slate-900 border border-slate-700 rounded-lg hover:bg-slate-700 transition">Search</button>
        </div>
      </div>
      <div className="divide-y divide-slate-700/50 max-h-[600px] overflow-y-auto custom-scrollbar">
        {sortedTransactions.length === 0 ? (
          <div className="p-12 text-center text-slate-500 font-bold uppercase tracking-widest text-xs">No ledger entries found.</div>
        ) : (
          sortedTransactions.map((t) => (
            <div key={t.id} className={`p-5 hover:bg-slate-700/30 transition-all flex items-center justify-between group ${t.isAnomaly ? 'bg-red-500/5 border-l-4 border-l-red-500' : ''}`}>
              <div className="flex items-center gap-6">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg transition-transform group-hover:scale-105 ${t.type === 'income' ? 'bg-green-500/10 text-green-400' : 'bg-blue-500/10 text-blue-400'}`}>
                  {t.type === 'income' ? (
                    <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M7 11l5-5m0 0l5 5m-5-5v12" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  ) : (
                    <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M17 13l-5 5m0 0l-5-5m5 5V6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-black text-white">{t.merchant}</h4>
                    {t.isAnomaly && <span className="text-[8px] bg-red-500 text-white px-1.5 py-0.5 rounded-full font-black uppercase">Anomaly</span>}
                  </div>
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{t.category} • {new Date(t.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</p>
                </div>
              </div>
              <div className="text-right">
                <p className={`text-lg font-black ${t.type === 'income' ? 'text-green-400' : 'text-slate-100'}`}>
                  {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount, currency.code)}
                </p>
                <p className="text-[10px] text-slate-500 font-bold uppercase">Success</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default TransactionList;
