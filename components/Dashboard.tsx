
import React, { useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Transaction, BudgetPrediction, Currency } from '../types';
import { formatCurrency } from '../utils/financeUtils';

interface DashboardProps {
  transactions: Transaction[];
  prediction: BudgetPrediction;
  currency: Currency;
}

const Dashboard: React.FC<DashboardProps> = ({ transactions, prediction, currency }) => {
  const chartData = useMemo(() => {
    const sorted = [...transactions].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    let cumulative = 0;
    return sorted.map(t => {
      if (t.type === 'expense') cumulative += t.amount;
      return {
        date: new Date(t.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
        spent: cumulative
      };
    });
  }, [transactions]);

  const totalBalance = useMemo(() => {
    return transactions.reduce((sum, t) => t.type === 'income' ? sum + t.amount : sum - t.amount, 0);
  }, [transactions]);

  const monthlyExpense = useMemo(() => {
    return transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
  }, [transactions]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 shadow-lg">
          <p className="text-slate-400 text-sm font-medium">Total Balance</p>
          <h2 className="text-3xl font-bold mt-2 text-white">{formatCurrency(totalBalance, currency.code)}</h2>
        </div>

        <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 shadow-lg">
          <p className="text-slate-400 text-sm font-medium">Monthly Spending</p>
          <h2 className="text-3xl font-bold mt-2 text-teal-400">{formatCurrency(monthlyExpense, currency.code)}</h2>
        </div>

        <div className={`p-6 rounded-2xl border shadow-lg ${prediction.isOverBudget ? 'bg-red-900/20 border-red-500/50' : 'bg-blue-900/20 border-blue-500/50'}`}>
          <p className="text-slate-400 text-sm font-medium">Budget Burn Projection</p>
          <h2 className={`text-3xl font-bold mt-2 ${prediction.isOverBudget ? 'text-red-400' : 'text-blue-400'}`}>
            {prediction.predictedDate}
          </h2>
          <div className="mt-4 text-xs">
            <p className="text-slate-300">Daily limit to stay safe: <span className="font-bold text-white">{formatCurrency(prediction.dailySpendLimit, currency.code)}</span></p>
          </div>
        </div>
      </div>

      <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 shadow-lg h-[400px]">
        <h3 className="text-lg font-semibold mb-6">Spending Trend ({currency.code})</h3>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="colorSpent" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#2dd4bf" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#2dd4bf" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
            <XAxis dataKey="date" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `${currency.symbol}${val}`} />
            <Tooltip 
              contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
              itemStyle={{ color: '#2dd4bf' }}
              formatter={(value: number) => [formatCurrency(value, currency.code), 'Spent']}
            />
            <Area type="monotone" dataKey="spent" stroke="#2dd4bf" strokeWidth={3} fillOpacity={1} fill="url(#colorSpent)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Dashboard;
