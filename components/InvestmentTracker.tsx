
import React, { useMemo } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as ReTooltip } from 'recharts';
import { Investment, Currency } from '../types';
import { formatCurrency } from '../utils/financeUtils';

interface InvestmentTrackerProps {
  investments: Investment[];
  currency: Currency;
}

const InvestmentTracker: React.FC<InvestmentTrackerProps> = ({ investments, currency }) => {
  const totalValue = useMemo(() => investments.reduce((sum, i) => sum + (i.shares * i.currentPrice), 0), [investments]);
  const totalProfit = useMemo(() => investments.reduce((sum, i) => sum + (i.shares * (i.currentPrice - i.purchasePrice)), 0), [investments]);
  
  const chartData = useMemo(() => {
    return investments.map(i => ({
      name: i.symbol,
      value: i.shares * i.currentPrice
    }));
  }, [investments]);

  const COLORS = ['#2dd4bf', '#3b82f6', '#8b5cf6', '#ec4899'];

  return (
    <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 shadow-xl h-full flex flex-col">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h3 className="text-lg font-bold">Portfolio Performance</h3>
          <p className="text-slate-400 text-xs">Real-time asset tracking</p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-white">{formatCurrency(totalValue, currency.code)}</p>
          <p className={`text-xs font-medium ${totalProfit >= 0 ? 'text-green-400' : 'text-red-400'}`}>
            {totalProfit >= 0 ? '+' : ''}{formatCurrency(totalProfit, currency.code)} ({((totalProfit / totalValue) * 100).toFixed(2)}%)
          </p>
        </div>
      </div>

      <div className="flex-1 flex flex-col md:flex-row gap-6">
        <div className="w-full md:w-1/2 h-[200px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={chartData} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                {chartData.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <ReTooltip 
                contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }}
                formatter={(val: number) => formatCurrency(val, currency.code)}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="w-full md:w-1/2 space-y-3">
          {investments.map((inv, idx) => (
            <div key={inv.id} className="flex items-center justify-between p-2 rounded-lg bg-slate-900/50 border border-slate-700/50">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[idx % COLORS.length] }}></div>
                <span className="text-xs font-bold">{inv.symbol}</span>
              </div>
              <div className="text-right">
                <p className="text-[10px] text-slate-400">{inv.shares} shares</p>
                <p className="text-xs font-medium text-white">{formatCurrency(inv.shares * inv.currentPrice, currency.code)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default InvestmentTracker;
