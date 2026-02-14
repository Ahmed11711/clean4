
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AddMoneyScreen: React.FC = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [amount, setAmount] = useState('100');
  const [selectedMethod, setSelectedMethod] = useState('visa');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleNextStep = () => {
    if (step === 1) {
      setStep(2);
    } else {
      setIsProcessing(true);
      setTimeout(() => {
        setIsProcessing(false);
        alert(`Successfully added $${amount} to your wallet!`);
        navigate('/wallet');
      }, 2000);
    }
  };

  return (
    <div className="bg-white dark:bg-slate-900 min-h-screen flex flex-col relative overflow-hidden">
      {/* Header */}
      <header className="px-4 pt-16 pb-6 flex items-center justify-between sticky top-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md z-10">
        <button 
          onClick={() => step === 1 ? navigate(-1) : setStep(1)} 
          className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 transition-all active:scale-90"
        >
          <span className="material-icons-round">{step === 1 ? 'arrow_back_ios_new' : 'keyboard_arrow_left'}</span>
        </button>
        <h1 className="text-lg font-bold text-slate-900 dark:text-white">
          {step === 1 ? 'Enter Amount' : 'Payment Method'}
        </h1>
        <div className="w-10"></div>
      </header>

      <main className="flex-1 px-8 overflow-y-auto no-scrollbar pb-40">
        {step === 1 ? (
          <div className="animate-in fade-in slide-in-from-right-4 duration-300">
            <div className="mt-12 text-center">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">How much to top up?</label>
              <div className="mt-6 flex items-center justify-center space-x-3">
                <span className="text-4xl font-bold text-primary">$</span>
                <input
                  autoFocus
                  className="w-48 text-6xl font-bold bg-transparent border-none focus:ring-0 text-slate-900 dark:text-white p-0 placeholder:text-slate-200 tabular-nums"
                  placeholder="0.00"
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                />
              </div>
            </div>

            <div className="mt-12 grid grid-cols-4 gap-3">
              {['20', '50', '100', '200'].map((val) => (
                <button 
                  key={val} 
                  onClick={() => setAmount(val)}
                  className={`py-4 rounded-2xl font-bold text-xs transition-all active:scale-95 shadow-sm border ${amount === val ? 'border-primary bg-primary/10 text-primary' : 'border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400'}`}
                >
                  +${val}
                </button>
              ))}
            </div>

            <div className="mt-16 p-6 bg-slate-50 dark:bg-slate-800/50 rounded-3xl border border-slate-100 dark:border-slate-700">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                  <span className="material-icons-round">info</span>
                </div>
                <div>
                  <h4 className="text-sm font-bold">Wallet Bonus</h4>
                  <p className="text-xs text-slate-500">Add $100 or more to get a 5% extra bonus instantly.</p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="animate-in fade-in slide-in-from-right-4 duration-300">
            <div className="mt-8 space-y-4">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-base font-bold text-slate-900 dark:text-white">Saved Cards</h2>
                <span className="text-[10px] font-bold text-slate-300 uppercase">Step 2 of 2</span>
              </div>
              
              <label 
                onClick={() => setSelectedMethod('visa')}
                className={`flex items-center p-5 rounded-2xl border-2 transition-all cursor-pointer shadow-sm ${selectedMethod === 'visa' ? 'border-primary bg-primary/[0.03] dark:bg-primary/5' : 'border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-800'}`}
              >
                <div className="w-14 h-10 bg-white dark:bg-slate-800 rounded-lg flex items-center justify-center border border-slate-100 dark:border-slate-700 shrink-0">
                  <img className="w-10 h-auto object-contain" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDYNZzci6hbxthbPYFAtEFthQt2BEElkYR18z08msD_bUBzJhqWSPvnVHU40D1uPObMjHhDuGEJYnYJT0p6s_RsxUIhrGtE3wEL8upvaaAJYHMIBSK5xzXAATRUSFyKj6DxAE4EoyegHZn9wpQBJgBcOWM1807ECD-OwKVjnGSw0dAqll8uyNU-ohU_WWCE0gCUc0wm6c2NUL5iOTCZiAWO1zTsyGbxR8OB_OaBsurkAAhVEb2SUZCPHBFx-DuF0lR4wfHH8QPwnyZ2" />
                </div>
                <div className="ml-5 flex-1">
                  <p className="text-sm font-bold text-slate-900 dark:text-white tracking-widest">Visa •••• 4242</p>
                  <p className="text-[10px] font-bold text-slate-400 mt-1 uppercase">Expires 12/26</p>
                </div>
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shadow-lg transition-all ${selectedMethod === 'visa' ? 'border-primary shadow-primary/20' : 'border-slate-200 dark:border-slate-700'}`}>
                  {selectedMethod === 'visa' && <div className="w-3 h-3 rounded-full bg-primary animate-in zoom-in-50"></div>}
                </div>
              </label>

              <label 
                onClick={() => setSelectedMethod('mastercard')}
                className={`flex items-center p-5 rounded-2xl border-2 transition-all cursor-pointer shadow-sm ${selectedMethod === 'mastercard' ? 'border-primary bg-primary/[0.03] dark:bg-primary/5' : 'border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-800'}`}
              >
                <div className="w-14 h-10 bg-white dark:bg-slate-800 rounded-lg flex items-center justify-center border border-slate-100 dark:border-slate-700 shrink-0">
                  <img className="w-10 h-auto object-contain" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCg2Xv_HBDqy9xT6cbNXS0avv4UkMHcd2DDj9pGWnFN_kspeGi-fkK0CMi5JuuEZVDZKA4af6gafV65C8Et0b66nQfTQkhU4nJo-Kb9MPElsYlGRY8rutcNFoZO6gtT_YseeuUqJ5NqBnRnXjjp0OfwokQOoVkJpjItSY0BfIMl6iyK-Rr6gvRzXdGgPDlGzWUDeaw34LTGRbZ0pSm3D-La_1Iby_FYOY0htz9KdNp1g9ZHnLADUaLeQ75Oovm7xi2UeJQF5IKukkAg" />
                </div>
                <div className="ml-5 flex-1">
                  <p className="text-sm font-bold text-slate-900 dark:text-white tracking-widest">Mastercard •••• 8812</p>
                  <p className="text-[10px] font-bold text-slate-400 mt-1 uppercase">Expires 09/25</p>
                </div>
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shadow-lg transition-all ${selectedMethod === 'mastercard' ? 'border-primary shadow-primary/20' : 'border-slate-200 dark:border-slate-700'}`}>
                  {selectedMethod === 'mastercard' && <div className="w-3 h-3 rounded-full bg-primary animate-in zoom-in-50"></div>}
                </div>
              </label>

              <button className="w-full flex items-center p-5 rounded-2xl border border-dashed border-slate-200 dark:border-slate-700 hover:border-primary group transition-all">
                <div className="w-14 h-10 rounded-lg flex items-center justify-center bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700">
                  <span className="material-icons-round text-slate-400 group-hover:text-primary transition-colors">add</span>
                </div>
                <span className="ml-5 text-sm font-bold text-slate-400 group-hover:text-primary transition-colors uppercase tracking-widest">Add New Card</span>
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Pagination & Footer Action */}
      <div className="fixed bottom-0 w-full max-w-[450px] p-6 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border-t border-slate-100 dark:border-slate-800 z-50">
        {/* Pagination Dots */}
        <div className="flex justify-center items-center gap-2 mb-6">
          <div 
            onClick={() => setStep(1)}
            className={`h-1.5 transition-all duration-300 rounded-full cursor-pointer ${step === 1 ? 'w-8 bg-primary' : 'w-2 bg-slate-200 dark:bg-slate-700'}`}
          ></div>
          <div 
            onClick={() => setStep(2)}
            className={`h-1.5 transition-all duration-300 rounded-full cursor-pointer ${step === 2 ? 'w-8 bg-primary' : 'w-2 bg-slate-200 dark:bg-slate-700'}`}
          ></div>
        </div>

        <button 
          onClick={handleNextStep}
          disabled={isProcessing}
          className={`w-full bg-primary hover:bg-primary/90 text-white font-bold py-5 rounded-2xl shadow-xl shadow-primary/30 transition-all flex items-center justify-center space-x-3 active:scale-95 ${isProcessing ? 'opacity-70 cursor-wait' : ''}`}
        >
          {isProcessing ? (
            <span className="flex items-center gap-2">
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              <span className="text-sm uppercase tracking-widest">Processing...</span>
            </span>
          ) : (
            <>
              <span className="text-sm uppercase tracking-[0.2em]">{step === 1 ? 'Select Payment' : 'Confirm Top Up'}</span>
              <span className="w-1 h-1 rounded-full bg-white/50"></span>
              <span className="text-sm">${amount}.00</span>
            </>
          )}
        </button>
        
        <div className="mt-5 flex items-center justify-center space-x-2 text-slate-300">
          <span className="material-icons-round text-sm">verified_user</span>
          <span className="text-[9px] uppercase font-bold tracking-[0.2em]">Secure encrypted payment</span>
        </div>
      </div>
    </div>
  );
};

export default AddMoneyScreen;
