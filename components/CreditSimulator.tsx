
import React, { useState } from 'react';
import { CreditScoreData } from '../types';
import { simulateCreditScore } from '../services/geminiService';

interface CreditSimulatorProps {
  data: CreditScoreData;
}

const CreditSimulator: React.FC<CreditSimulatorProps> = ({ data }) => {
  const [simulationResult, setSimulationResult] = useState<string | null>(null);
  const [isSimulating, setIsSimulating] = useState(false);
  const [action, setAction] = useState('');

  const handleSimulate = async () => {
    if (!action) return;
    setIsSimulating(true);
    try {
      const result = await simulateCreditScore(data, action);
      setSimulationResult(result);
    } catch (e) {
      setSimulationResult("Failed to simulate. Please try again.");
    } finally {
      setIsSimulating(false);
    }
  };

  const getScoreColor = (score: number) => {
    if (score > 750) return 'text-green-400';
    if (score > 650) return 'text-yellow-400';
    return 'text-red-400';
  };

  return (
    <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 shadow-xl">
      <h3 className="text-lg font-bold mb-4">Credit Score Engine</h3>
      
      <div className="flex items-center justify-between p-4 bg-slate-900 rounded-xl mb-6">
        <div className="text-center">
          <p className="text-[10px] text-slate-400 uppercase tracking-widest mb-1">Current Score</p>
          <p className={`text-4xl font-black ${getScoreColor(data.score)}`}>{data.score}</p>
          <p className="text-[10px] text-slate-500 mt-1">Updated {new Date(data.lastUpdated).toLocaleDateString()}</p>
        </div>
        <div className="w-px h-12 bg-slate-700"></div>
        <div className="space-y-1">
          <div className="flex justify-between text-[10px] gap-8">
            <span className="text-slate-400">Payments</span>
            <span className="text-green-400 font-bold uppercase">{data.factors.paymentHistory}</span>
          </div>
          <div className="flex justify-between text-[10px] gap-8">
            <span className="text-slate-400">Utilization</span>
            <span className="text-white font-bold">{data.factors.utilization}%</span>
          </div>
          <div className="flex justify-between text-[10px] gap-8">
            <span className="text-slate-400">Avg Age</span>
            <span className="text-white font-bold">{data.factors.accountAge}y</span>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <p className="text-xs font-medium text-slate-300">AI Credit Simulator</p>
        <div className="flex gap-2">
          <input 
            type="text" 
            value={action}
            onChange={(e) => setAction(e.target.value)}
            placeholder="e.g. Taking $50k auto loan"
            className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white outline-none focus:ring-1 focus:ring-indigo-500"
          />
          <button 
            onClick={handleSimulate}
            disabled={isSimulating}
            className="px-3 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-bold transition disabled:opacity-50"
          >
            {isSimulating ? '...' : 'Simulate'}
          </button>
        </div>
        {simulationResult && (
          <div className="p-3 bg-indigo-900/20 border border-indigo-500/30 rounded-lg text-[10px] text-indigo-200 leading-relaxed italic">
            {simulationResult}
          </div>
        )}
      </div>
    </div>
  );
};

export default CreditSimulator;
