
import React, { useState, useRef } from 'react';
import { scanReceipt } from '../services/geminiService';
import { Transaction } from '../types';

interface ReceiptScannerProps {
  onTransactionDetected: (transaction: Partial<Transaction>) => void;
}

const ReceiptScanner: React.FC<ReceiptScannerProps> = ({ onTransactionDetected }) => {
  const [isScanning, setIsScanning] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsScanning(true);
    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64String = (reader.result as string).split(',')[1];
      try {
        const data = await scanReceipt(base64String);
        onTransactionDetected({
          amount: data.total_amount,
          merchant: data.merchant_name,
          category: data.suggested_category,
          date: data.date,
          type: 'expense'
        });
      } catch (error) {
        console.error("Scan failed", error);
        alert("Failed to read receipt. Try again.");
      } finally {
        setIsScanning(false);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="flex items-center">
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileUpload}
        className="hidden"
        accept="image/*"
      />
      <button
        onClick={() => fileInputRef.current?.click()}
        disabled={isScanning}
        className="fixed bottom-8 right-8 w-16 h-16 bg-teal-500 hover:bg-teal-400 text-white rounded-full shadow-2xl flex items-center justify-center transition-all transform hover:scale-110 active:scale-95 z-50 disabled:opacity-50 disabled:cursor-not-allowed"
        title="Scan Receipt"
      >
        {isScanning ? (
           <svg className="animate-spin h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
             <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
             <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
           </svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        )}
      </button>
    </div>
  );
};

export default ReceiptScanner;
