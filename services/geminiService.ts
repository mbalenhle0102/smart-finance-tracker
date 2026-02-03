
import { GoogleGenAI, Type } from "@google/genai";
import { ReceiptData, ChatMessage } from "../types";

// Always initialize GoogleGenAI with a named parameter using process.env.API_KEY directly.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const scanReceipt = async (base64Image: string): Promise<ReceiptData> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: {
      parts: [
        {
          inlineData: {
            mimeType: 'image/jpeg',
            data: base64Image,
          },
        },
        {
          text: "Perform high-precision OCR. Extract: merchant, total, currency, date, and suggested category. Also list line items if clearly visible.",
        },
      ],
    },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          merchant_name: { type: Type.STRING },
          total_amount: { type: Type.NUMBER },
          currency: { type: Type.STRING },
          date: { type: Type.STRING },
          suggested_category: { type: Type.STRING },
          line_items: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                description: { type: Type.STRING },
                amount: { type: Type.NUMBER }
              }
            }
          }
        },
        required: ["merchant_name", "total_amount", "currency", "date", "suggested_category"],
      },
    },
  });

  return JSON.parse(response.text || '{}') as ReceiptData;
};

export const detectAnomalies = async (transactions: any[]) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Analyze these transactions for fraud or anomalies: ${JSON.stringify(transactions)}. Identify any that look suspicious compared to the rest. Return a concise bulleted list explaining why.`,
  });
  return response.text;
};

export const simulateCreditScore = async (currentData: any, action: string) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: `Current Credit Info: ${JSON.stringify(currentData)}. User Action: "${action}". Predict the impact on the credit score and provide 3 tips to improve it.`,
  });
  return response.text;
};

export const getFinancialAdvice = async (transactions: any[], budgets: any[]) => {
  const response = await ai.models.generateContent({
    model: 'gemini-flash-lite-latest',
    contents: `Act as a senior portfolio manager. Transactions: ${JSON.stringify(transactions)}, Budgets: ${JSON.stringify(budgets)}. Give 3 hyper-targeted optimization tips.`,
  });
  return response.text;
};

export const startChat = (history: ChatMessage[], context?: { transactions: any[], budgets: any[], investments: any[], currency: string }) => {
  const systemInstruction = `You are the 'Smart FinTrack AI' - an elite financial strategist.
  Context:
  - User Currency: ${context?.currency}
  - Budgets: ${JSON.stringify(context?.budgets)}
  - Portfolio: ${JSON.stringify(context?.investments)}
  - Transactions: ${JSON.stringify(context?.transactions)}
  
  You have advanced knowledge in:
  1. Tax-loss harvesting
  2. Portfolio rebalancing
  3. Real estate vs stock market cycles
  4. Personal burn rate calculations
  5. Anomaly detection explainability
  
  Be precise. Use charts (markdown tables) and bold numbers.`;

  return ai.chats.create({
    model: 'gemini-3-pro-preview',
    config: { systemInstruction },
  });
};
