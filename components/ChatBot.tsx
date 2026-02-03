
import React, { useState, useRef, useEffect } from 'react';
import { startChat } from '../services/geminiService';
// Import Investment type to fix type errors
import { ChatMessage, Transaction, Budget, Currency, Investment } from '../types';

interface ChatBotProps {
  transactions: Transaction[];
  budgets: Budget[];
  investments: Investment[];
  currency: Currency;
}

const ChatBot: React.FC<ChatBotProps> = ({ transactions, budgets, investments, currency }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const chatInstance = useRef<any>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const toggleChat = () => {
    setIsOpen(!isOpen);
    if (!chatInstance.current) {
      // Pass investments to startChat as required by the context parameter
      chatInstance.current = startChat([], { transactions, budgets, investments, currency: currency.code });
    }
  };

  const handleSend = async (textToSend: string) => {
    if (!textToSend.trim() || isTyping) return;

    const userMessage: ChatMessage = { role: 'user', parts: [{ text: textToSend }] };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    try {
      if (!chatInstance.current) {
        // Pass investments to startChat as required by the context parameter
        chatInstance.current = startChat([], { transactions, budgets, investments, currency: currency.code });
      }
      const result = await chatInstance.current.sendMessage({ message: textToSend });
      const botMessage: ChatMessage = { role: 'model', parts: [{ text: result.text }] };
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error("Chat error", error);
      setMessages(prev => [...prev, { role: 'model', parts: [{ text: "Sorry, I'm having trouble connecting right now." }] }]);
    } finally {
      setIsTyping(false);
    }
  };

  const quickActions = [
    { label: "📊 Analyze Spend", prompt: "Can you analyze my current spending across all categories and tell me where I'm overspending?" },
    { label: "💡 Saving Tips", prompt: "Based on my data, give me 3 specific ways I can save money this month." },
    { label: "🎓 Learn Skills", prompt: "How can I improve my budgeting skills? Teach me a method like the 50/30/20 rule using my actual numbers." },
    { label: "🧮 Forecast", prompt: "Calculate if I'll stay within my total budget by the end of the month based on my current pace." }
  ];

  return (
    <>
      <button
        onClick={toggleChat}
        className="fixed bottom-8 right-28 w-16 h-16 bg-blue-600 hover:bg-blue-500 text-white rounded-full shadow-2xl flex items-center justify-center transition-all transform hover:scale-110 active:scale-95 z-50"
        title="Financial Assistant"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
        </svg>
      </button>

      {isOpen && (
        <div className="fixed bottom-28 right-8 w-[380px] h-[600px] bg-slate-800 border border-slate-700 rounded-2xl shadow-2xl z-[55] flex flex-col overflow-hidden animate-in slide-in-from-bottom-5 duration-300">
          {/* Header */}
          <div className="p-4 bg-slate-700 border-b border-slate-600 flex justify-between items-center shadow-md">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center text-white">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M13 10V3L4 14h7v7l9-11h-7z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </div>
              <div>
                <h3 className="font-bold text-white text-sm">FinTrack Coach</h3>
                <div className="flex items-center gap-1">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                  <span className="text-[10px] text-slate-400">Context Active (Pro)</span>
                </div>
              </div>
            </div>
            <button onClick={toggleChat} className="text-slate-400 hover:text-white transition">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>

          {/* Messages Area */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-900/50">
            {messages.length === 0 && (
              <div className="flex flex-col items-center justify-center h-full text-center p-6">
                <div className="w-16 h-16 bg-blue-500/10 rounded-full flex items-center justify-center text-blue-400 mb-4">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m.599-2.101V15M12 16c-1.11 0-2.08-.402-2.599-1M12 16V15" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </div>
                <p className="text-slate-100 font-semibold mb-2">How can I help you today?</p>
                <p className="text-slate-400 text-sm mb-6">I have access to your budgets and transactions to give you personalized coaching.</p>
                <div className="grid grid-cols-2 gap-2 w-full">
                  {quickActions.map((action, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSend(action.prompt)}
                      className="p-3 bg-slate-800 border border-slate-700 rounded-xl text-[11px] text-slate-300 hover:bg-slate-700 hover:text-white transition text-left leading-tight"
                    >
                      {action.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
            
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-3 rounded-2xl text-sm leading-relaxed ${
                  m.role === 'user' 
                    ? 'bg-blue-600 text-white rounded-tr-none' 
                    : 'bg-slate-700 text-slate-100 rounded-tl-none border border-slate-600 shadow-sm'
                }`}>
                  <div className="prose prose-sm prose-invert max-w-none">
                    {m.parts[0].text.split('\n').map((line, idx) => (
                      <p key={idx} className={idx > 0 ? 'mt-2' : ''}>{line}</p>
                    ))}
                  </div>
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-slate-700 p-3 rounded-2xl rounded-tl-none flex gap-1 items-center border border-slate-600">
                  <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce delay-75"></div>
                  <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce delay-150"></div>
                </div>
              </div>
            )}
          </div>

          {/* Input Area */}
          <div className="bg-slate-800 border-t border-slate-700 p-4">
            {messages.length > 0 && (
              <div className="flex gap-2 overflow-x-auto pb-3 no-scrollbar">
                {quickActions.map((action, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSend(action.prompt)}
                    className="whitespace-nowrap px-3 py-1 bg-slate-700 border border-slate-600 rounded-full text-[10px] text-slate-300 hover:bg-slate-600 hover:text-white transition"
                  >
                    {action.label.split(' ')[1]}
                  </button>
                ))}
              </div>
            )}
            <form onSubmit={(e) => { e.preventDefault(); handleSend(input); }} className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask your coach anything..."
                className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition"
              />
              <button
                type="submit"
                disabled={!input.trim() || isTyping}
                className="p-2 bg-blue-600 text-white rounded-xl hover:bg-blue-500 disabled:opacity-50 transition shadow-lg shadow-blue-500/20"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default ChatBot;
