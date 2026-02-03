
import React from 'react';
import { Currency, Budget, Investment, CreditScoreData, Transaction } from './types';

export const CATEGORIES = [
  'Food & Dining', 'Shopping', 'Transport', 'Bills & Utilities',
  'Entertainment', 'Health', 'Education', 'Income', 'Investments', 'Others'
];

export const CURRENCIES: Currency[] = [
  { code: 'USD', symbol: '$', name: 'US Dollar' },
  { code: 'ZAR', symbol: 'R', name: 'South African Rand' },
  { code: 'CNY', symbol: '¥', name: 'Chinese Yuan' },
  { code: 'GBP', symbol: '£', name: 'British Pound' },
  { code: 'EUR', symbol: '€', name: 'Euro' },
  { code: 'JPY', symbol: '¥', name: 'Japanese Yen' },
];

export const INITIAL_TRANSACTIONS: Transaction[] = [
  { id: '1', amount: 12.50, category: 'Food & Dining', merchant: 'Starbucks', date: '2024-05-01', type: 'expense' },
  { id: '2', amount: 45.00, category: 'Transport', merchant: 'Uber', date: '2024-05-02', type: 'expense' },
  { id: '3', amount: 120.00, category: 'Shopping', merchant: 'Amazon', date: '2024-05-03', type: 'expense' },
  { id: '4', amount: 2500.00, category: 'Income', merchant: 'Monthly Salary', date: '2024-05-01', type: 'income' },
  { id: '5', amount: 65.20, category: 'Food & Dining', merchant: 'Whole Foods', date: '2024-05-04', type: 'expense' },
  { id: '6', amount: 15.00, category: 'Entertainment', merchant: 'Netflix', date: '2024-05-05', type: 'expense' },
  { id: '7', amount: 850.00, category: 'Shopping', merchant: 'Apple Store', date: '2024-05-06', type: 'expense', isAnomaly: true },
];

export const INITIAL_BUDGETS: Budget[] = [
  { id: 'b1', category: 'Food & Dining', limit: 500, spent: 77.70 },
  { id: 'b2', category: 'Shopping', limit: 300, spent: 970.00 },
  { id: 'b3', category: 'Transport', limit: 200, spent: 45.00 },
];

export const INITIAL_INVESTMENTS: Investment[] = [
  { id: 'i1', symbol: 'AAPL', name: 'Apple Inc.', shares: 10, purchasePrice: 150.25, currentPrice: 185.40, type: 'stock' },
  { id: 'i2', symbol: 'BTC', name: 'Bitcoin', shares: 0.05, purchasePrice: 42000, currentPrice: 64200, type: 'crypto' },
  { id: 'i3', symbol: 'VOO', name: 'Vanguard S&P 500', shares: 5, purchasePrice: 410, currentPrice: 472.15, type: 'etf' },
];

export const INITIAL_CREDIT: CreditScoreData = {
  score: 742,
  lastUpdated: '2024-05-01',
  factors: {
    paymentHistory: 'good',
    utilization: 12,
    accountAge: 6.5,
  }
};

export const getCategoryIcon = (category: string) => {
  switch (category) {
    case 'Food & Dining':
      return <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>;
    case 'Shopping':
      return <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>;
    case 'Transport':
      return <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>;
    case 'Bills & Utilities':
      return <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>;
    case 'Investments':
      return <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" /></svg>;
    case 'Income':
      return <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m.599-2.101V15M12 16c-1.11 0-2.08-.402-2.599-1M12 16V15" /></svg>;
    default:
      return <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z" /></svg>;
  }
};
