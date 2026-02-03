
export type TransactionType = 'income' | 'expense' | 'investment';

export interface Transaction {
  id: string;
  amount: number;
  category: string;
  merchant: string;
  date: string;
  type: TransactionType;
  isAnomaly?: boolean;
}

export interface Budget {
  id: string;
  category: string;
  limit: number;
  spent: number;
}

export interface Investment {
  id: string;
  symbol: string;
  name: string;
  shares: number;
  purchasePrice: number;
  currentPrice: number;
  type: 'stock' | 'crypto' | 'etf';
}

export interface CreditScoreData {
  score: number;
  lastUpdated: string;
  factors: {
    paymentHistory: 'good' | 'fair' | 'poor';
    utilization: number;
    accountAge: number;
  };
}

export interface ReceiptData {
  merchant_name: string;
  total_amount: number;
  currency: string;
  date: string;
  suggested_category: string;
  line_items?: { description: string; amount: number }[];
}

export interface BudgetPrediction {
  predictedDate: string | null;
  dailySpendLimit: number;
  isOverBudget: boolean;
  daysRemaining: number;
}

export interface Currency {
  code: string;
  symbol: string;
  name: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  parts: { text: string }[];
}
