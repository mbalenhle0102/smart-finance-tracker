
import React, { useState, useEffect, useMemo } from 'react';
import { Transaction, Budget, BudgetPrediction, Currency, Investment, CreditScoreData } from './types';
import { INITIAL_TRANSACTIONS, INITIAL_BUDGETS, CURRENCIES, getCategoryIcon, INITIAL_INVESTMENTS, INITIAL_CREDIT } from './constants';
import { calculateBudgetBurn, formatCurrency } from './utils/financeUtils';
import Dashboard from './components/Dashboard';
import TransactionList from './components/TransactionList';
import ReceiptScanner from './components/ReceiptScanner';
import BudgetModal from './components/BudgetModal';
import ChatBot from './components/ChatBot';
import InvestmentTracker from './components/InvestmentTracker';
import CreditSimulator from './components/CreditSimulator';
import { getFinancialAdvice, detectAnomalies } from './services/geminiService';

const App: React.FC = () => {
  const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS);
  const [budgets, setBudgets] = useState<Budget[]>(INITIAL_BUDGETS);
  const [investments] = useState<Investment[]>(INITIAL_INVESTMENTS);
  const [credit] = useState<CreditScoreData>(INITIAL_CREDIT);
  const [currency, setCurrency] = useState<Currency>(CURRENCIES[0]);
  const [advice, setAdvice] = useState<string>('Generating high-precision insights...');
  const [anomalies, setAnomalies] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'transactions' | 'investments' | 'credit'>('dashboard');
  
  const [isBudgetModalOpen, setIsBudgetModalOpen] = useState(false);
  const [editingBudget, setEditingBudget] = useState<Budget | undefined>(undefined);

  const totalMonthlyBudgetLimit = useMemo(() => budgets.reduce((sum, b) => sum + b.limit, 0), [budgets]);
  const prediction = useMemo(() => calculateBudgetBurn(transactions, totalMonthlyBudgetLimit), [transactions, totalMonthlyBudgetLimit]);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const [aiAdvice, anomalyReport] = await Promise.all([
          getFinancialAdvice(transactions, budgets),
          detectAnomalies(transactions.slice(0, 10))
        ]);
        setAdvice(aiAdvice || 'Keep tracking to get personalized insights!');
        setAnomalies(anomalyReport);
      } catch (e) {
        setAdvice('Secure connection maintained. Real-time insights paused.');
      }
    };
    fetchAnalytics();
  }, [transactions, budgets]);

  const addTransaction = (partial: Partial<Transaction>) => {
    const newTransaction: Transaction = {
      id: Math.random().toString(36).substr(2, 9),
      amount: partial.amount || 0,
      merchant: partial.merchant || 'Unknown',
      category: partial.category || 'Others',
      date: partial.date || new Date().toISOString().split('T')[0],
      type: partial.type || 'expense'
    };
    setTransactions(prev => [newTransaction, ...prev]);
  };

  const handleSaveBudget = (budget: Budget) => {
    setBudgets(prev => {
      const exists = prev.find(b => b.id === budget.id);
      if (exists) return prev.map(b => b.id === budget.id ? budget : b);
      return [...prev, budget];
    });
    setIsBudgetModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-900 flex text-slate-100 selection:bg-teal-500/30">
      {/* Sidebar Navigation */}
      <aside className="w-64 bg-slate-950 border-r border-slate-800 flex-col hidden lg:flex sticky top-0 h-screen">
        <div className="p-8">
          <div className="flex items-center gap-3 mb-10 group cursor-pointer">
            <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M13 10V3L4 14h7v7l9-11h-7z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>
            <h1 className="text-xl font-black tracking-tighter uppercase">FinTrack<span className="text-teal-400">.pro</span></h1>
          </div>

          <nav className="space-y-1.5">
            {[
              { id: 'dashboard', label: 'Dashboard', icon: 'M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z' },
              { id: 'transactions', label: 'Cash Flow', icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2' },
              { id: 'investments', label: 'Portfolio', icon: 'M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z' },
              { id: 'credit', label: 'Credit Hub', icon: 'M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z' },
            ].map(item => (
              <button 
                key={item.id}
                onClick={() => setActiveTab(item.id as any)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-semibold text-sm ${activeTab === item.id ? 'bg-slate-800 text-teal-400 border border-teal-500/20 shadow-lg' : 'text-slate-500 hover:text-white hover:bg-slate-900'}`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={item.icon} /></svg>
                {item.label}
              </button>
            ))}
          </nav>

          <div className="mt-8 pt-8 border-t border-slate-800">
             <label className="text-[10px] uppercase font-black text-slate-600 mb-3 block">Base Currency</label>
             <select 
              value={currency.code}
              onChange={(e) => setCurrency(CURRENCIES.find(c => c.code === e.target.value) || CURRENCIES[0])}
              className="w-full bg-slate-900 border border-slate-800 text-sm rounded-xl px-3 py-2.5 text-white outline-none focus:ring-1 focus:ring-teal-500 shadow-inner"
             >
               {CURRENCIES.map(c => <option key={c.code} value={c.code}>{c.name} ({c.symbol})</option>)}
             </select>
          </div>
        </div>

        <div className="mt-auto p-6 border-t border-slate-800">
          <div className="bg-slate-900/50 p-4 rounded-2xl border border-slate-800">
             <div className="flex items-center gap-2 mb-3">
               <span className="relative flex h-2 w-2">
                 <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                 <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500"></span>
               </span>
               <p className="text-[10px] uppercase font-black text-teal-500 tracking-widest">Risk Engine</p>
             </div>
             <p className="text-[10px] text-slate-400 leading-relaxed italic">
               {advice.length > 80 ? advice.substring(0, 80) + '...' : advice}
             </p>
          </div>
        </div>
      </aside>

      {/* Main Experience Layer */}
      <main className="flex-1 max-h-screen overflow-y-auto p-4 lg:p-12 space-y-12">
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h2 className="text-4xl font-black text-white tracking-tighter">
              {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} <span className="text-slate-700">Insights</span>
            </h2>
            <p className="text-slate-500 font-medium">Monitoring engine status: <span className="text-teal-400">OPTIMAL</span></p>
          </div>
          <div className="flex gap-4">
             <button className="px-6 py-3 bg-slate-800 border border-slate-700 rounded-xl hover:bg-slate-700 transition flex items-center gap-2 font-bold text-sm shadow-xl">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                Reports
             </button>
             <button className="px-6 py-3 bg-teal-500 rounded-xl hover:bg-teal-400 transition text-white font-black text-sm flex items-center gap-2 shadow-2xl shadow-teal-500/20">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
                Sync Data
             </button>
          </div>
        </header>

        {activeTab === 'dashboard' && (
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
            <div className="xl:col-span-8 space-y-8">
              <Dashboard transactions={transactions} prediction={prediction} currency={currency} />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <InvestmentTracker investments={investments} currency={currency} />
                <CreditSimulator data={credit} />
              </div>
              <TransactionList transactions={transactions} currency={currency} />
            </div>
            
            <div className="xl:col-span-4 space-y-8">
               {/* Advanced Budget Module */}
               <div className="bg-slate-800 p-8 rounded-3xl border border-slate-700 shadow-2xl">
                  <div className="flex items-center justify-between mb-8">
                    <h3 className="font-black text-lg">Active Budgets</h3>
                    <button onClick={() => setIsBudgetModalOpen(true)} className="w-8 h-8 rounded-full bg-slate-900 flex items-center justify-center text-teal-400 hover:bg-slate-700 transition">+</button>
                  </div>
                  <div className="space-y-8">
                    {budgets.map(b => {
                      const percentage = Math.min(100, (b.spent / b.limit) * 100);
                      return (
                        <div key={b.id} className="cursor-pointer group animate-in slide-in-from-right-4 duration-300">
                          <div className="flex justify-between text-xs font-bold mb-3">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center text-slate-400 group-hover:bg-teal-500 group-hover:text-white transition-all shadow-lg">
                                {getCategoryIcon(b.category)}
                              </div>
                              <span className="text-slate-400 group-hover:text-white uppercase tracking-widest">{b.category}</span>
                            </div>
                            <span className="text-white pt-2">{formatCurrency(b.spent, currency.code)} / {formatCurrency(b.limit, currency.code)}</span>
                          </div>
                          <div className="h-1.5 bg-slate-900 rounded-full overflow-hidden">
                            <div className={`h-full rounded-full transition-all duration-1000 ${percentage > 90 ? 'bg-red-500' : 'bg-teal-500'}`} style={{ width: `${percentage}%` }} />
                          </div>
                        </div>
                      )
                    })}
                  </div>
               </div>

               {/* Anomaly Detection Hub */}
               <div className="bg-slate-800 p-8 rounded-3xl border border-red-500/20 shadow-2xl">
                  <div className="flex items-center gap-3 mb-6 text-red-400">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    <h3 className="font-black">Security Audit</h3>
                  </div>
                  <div className="text-xs text-slate-400 space-y-4 font-medium leading-relaxed italic border-l-2 border-red-500/30 pl-4">
                    {anomalies || "Analyzing recent cash flows for structural anomalies..."}
                  </div>
               </div>
            </div>
          </div>
        )}

        {activeTab === 'investments' && <InvestmentTracker investments={investments} currency={currency} />}
        {activeTab === 'credit' && <CreditSimulator data={credit} />}
        {activeTab === 'transactions' && <TransactionList transactions={transactions} currency={currency} />}
      </main>

      <ReceiptScanner onTransactionDetected={addTransaction} />
      <ChatBot transactions={transactions} budgets={budgets} investments={investments} currency={currency} />
      
      {isBudgetModalOpen && (
        <BudgetModal budget={editingBudget} onClose={() => setIsBudgetModalOpen(false)} onSave={handleSaveBudget} />
      )}
    </div>
  );
};

export default App;
