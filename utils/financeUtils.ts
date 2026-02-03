
import { Transaction, BudgetPrediction } from '../types';

export const calculateBudgetBurn = (
  transactions: Transaction[],
  totalBudget: number
): BudgetPrediction => {
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const today = now.getDate();

  const currentMonthExpenses = transactions.filter(t => {
    const d = new Date(t.date);
    return t.type === 'expense' && d.getMonth() === currentMonth && d.getFullYear() === currentYear;
  });

  const totalSpent = currentMonthExpenses.reduce((sum, t) => sum + t.amount, 0);
  const dailyAverage = today > 0 ? totalSpent / today : 0;
  
  let predictedDate: string | null = null;
  let isOverBudget = totalSpent > totalBudget;

  if (dailyAverage > 0 && !isOverBudget) {
    const daysUntilBurn = (totalBudget - totalSpent) / dailyAverage;
    const burnDay = Math.floor(today + daysUntilBurn);
    
    if (burnDay <= daysInMonth) {
      const prediction = new Date(currentYear, currentMonth, burnDay);
      predictedDate = prediction.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
    }
  }

  const remainingDays = daysInMonth - today;
  const remainingBudget = Math.max(0, totalBudget - totalSpent);
  const dailySpendLimit = remainingDays > 0 ? remainingBudget / remainingDays : 0;

  return {
    predictedDate: predictedDate || (isOverBudget ? 'Exceeded' : 'Safe'),
    dailySpendLimit: parseFloat(dailySpendLimit.toFixed(2)),
    isOverBudget,
    daysRemaining: remainingDays
  };
};

export const formatCurrency = (amount: number, currencyCode: string = 'USD') => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currencyCode,
  }).format(amount);
};
