
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const CardPaymentScreen: React.FC = () => {
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      navigate('/track/ORD-77291');
    }, 2000);
  };

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen flex flex-col relative">
      <header className="px-4 pt-16 pb-6 flex items-center justify-between sticky top-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md z-10 border-b border-slate-100 dark:border-slate-800">
        <button onClick={() => navigate(-1)} className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
          <span className="material-icons-round">arrow_back_ios_new</span>
        </button>
        <h1 className="text-lg font-bold text-slate-900 dark:text-white">Card Payment</h1>
        <div className="w-10"></div>
      </header>

      <main className="p-6">
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 text-white shadow-xl mb-10">
          <div className="flex justify-between items-start mb-12">
            <span className="text-sm font-bold opacity-70 tracking-widest">VISA</span>
            <span className="material-icons-round opacity-50">contactless</span>
          </div>
          <div className="space-y-6">
            <p className="text-xl font-medium tracking-[0.25em]">•••• •••• •••• ••••</p>
            <div className="flex justify-between items-end">
              <div className="space-y-1">
                <p className="text-[8px] opacity-60 uppercase font-bold tracking-widest">Card Holder</p>
                <p className="text-xs font-bold uppercase tracking-widest">Your Name</p>
              </div>
              <div className="space-y-1 text-right">
                <p className="text-[8px] opacity-60 uppercase font-bold tracking-widest">Expires</p>
                <p className="text-xs font-bold">MM/YY</p>
              </div>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-1">Cardholder Name</label>
            <input
              required
              className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-4 text-sm font-bold focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
              placeholder="John Doe"
              type="text"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-1">Card Number</label>
            <input
              required
              className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-4 text-sm font-bold focus:ring-2 focus:ring-primary focus:border-transparent outline-none tracking-widest"
              placeholder="0000 0000 0000 0000"
              type="text"
              inputMode="numeric"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-1">Expiry Date</label>
              <input
                required
                className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-4 text-sm font-bold focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                placeholder="MM/YY"
                type="text"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-1">CVV</label>
              <input
                required
                className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-4 text-sm font-bold focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                placeholder="000"
                type="password"
                maxLength={3}
              />
            </div>
          </div>

          <div className="pt-6">
            <button
              disabled={isProcessing}
              className={`w-full bg-primary text-white font-bold py-5 rounded-2xl shadow-xl shadow-primary/30 flex items-center justify-center gap-3 transition-all active:scale-95 ${isProcessing ? 'opacity-70 cursor-not-allowed' : ''}`}
            >
              {isProcessing ? (
                <>
                  <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                  Processing Payment...
                </>
              ) : (
                <>
                  Pay AED 140.00
                  <span className="material-icons-round">lock</span>
                </>
              )}
            </button>
            <p className="text-[9px] text-slate-400 text-center mt-6 uppercase font-bold tracking-widest flex items-center justify-center gap-1">
              <span className="material-icons-round text-[12px]">security</span>
              Secure 256-bit encrypted connection
            </p>
          </div>
        </form>
      </main>
    </div>
  );
};

export default CardPaymentScreen;
