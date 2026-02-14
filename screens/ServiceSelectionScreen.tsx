
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../App';

const ServiceSelectionScreen: React.FC = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  const handleContinue = () => {
    if (!isAuthenticated) {
      navigate('/login?redirect=/checkout');
    } else {
      navigate('/checkout');
    }
  };

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 min-h-screen pb-72">
      <header className="sticky top-0 z-40 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-primary/10 px-4 py-4 pt-12 flex items-center justify-between">
        <button onClick={() => navigate(-1)} className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
          <span className="material-icons-round">arrow_back_ios_new</span>
        </button>
        <h1 className="text-lg font-semibold dark:text-white">Service Selection</h1>
        <button className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
          <span className="material-icons-round">help_outline</span>
        </button>
      </header>

      <main className="px-4 mt-6 space-y-8">
        <section>
          <h2 className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4 px-1">Choose Service Type</h2>
          <div className="grid grid-cols-3 gap-3">
            <button className="flex flex-col items-center justify-center p-4 rounded-xl border-2 border-primary bg-primary/5 dark:bg-primary/20 transition-all">
              <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white mb-2">
                <span className="material-icons-round">local_laundry_service</span>
              </div>
              <span className="text-[10px] font-bold text-primary">Wash & Fold</span>
            </button>
            <button className="flex flex-col items-center justify-center p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 transition-all">
              <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400 mb-2">
                <span className="material-icons-round">dry_cleaning</span>
              </div>
              <span className="text-[10px] font-bold text-slate-600 dark:text-slate-400">Dry Clean</span>
            </button>
            <button className="flex flex-col items-center justify-center p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 transition-all">
              <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400 mb-2">
                <span className="material-icons-round">iron</span>
              </div>
              <span className="text-[10px] font-bold text-slate-600 dark:text-slate-400">Ironing</span>
            </button>
          </div>
        </section>

        <section className="bg-white dark:bg-slate-900 p-5 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <h3 className="font-bold text-slate-900 dark:text-white">Standard Bag</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">Up to 6kg of everyday clothes</p>
              <p className="text-primary font-bold mt-1">$15.00 <span className="text-[10px] text-slate-400 font-normal">/ per bag</span></p>
            </div>
            <div className="flex items-center gap-4 bg-primary/10 dark:bg-primary/20 p-1 rounded-full border border-primary/20">
              <button className="w-8 h-8 rounded-full bg-white dark:bg-slate-800 flex items-center justify-center text-primary shadow-sm">
                <span className="material-icons-round text-lg">remove</span>
              </button>
              <span className="font-bold text-slate-900 dark:text-white w-4 text-center">2</span>
              <button className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white shadow-md">
                <span className="material-icons-round text-lg">add</span>
              </button>
            </div>
          </div>
          <div className="mt-6 pt-6 border-t border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-3 text-xs text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-800/50 p-3 rounded-lg">
              <span className="material-icons-round text-primary text-sm">info</span>
              <span>Includes washing, drying, and folding. Separate whites available.</span>
            </div>
          </div>
        </section>

        <section className="space-y-6">
          <h2 className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4 px-1">Schedule Appointment</h2>
          <div className="flex p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
            <button className="flex-1 py-2.5 text-xs font-bold rounded-lg bg-white dark:bg-slate-700 shadow-sm text-slate-900 dark:text-white uppercase tracking-wider">Pickup</button>
            <button className="flex-1 py-2.5 text-xs font-bold rounded-lg text-slate-500 dark:text-slate-400 uppercase tracking-wider">Delivery</button>
          </div>
          <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
            <button className="flex-shrink-0 w-16 h-20 rounded-2xl bg-primary flex flex-col items-center justify-center text-white shadow-lg shadow-primary/30">
              <span className="text-[8px] uppercase font-bold opacity-80">Today</span>
              <span className="text-xl font-bold">24</span>
              <span className="text-[8px] font-medium uppercase">May</span>
            </button>
            {[25, 26, 27].map((day, idx) => (
              <button key={day} className={`flex-shrink-0 w-16 h-20 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col items-center justify-center text-slate-900 dark:text-white ${idx === 2 ? 'opacity-50' : ''}`}>
                <span className="text-[8px] uppercase font-bold text-slate-400">{['Sat', 'Sun', 'Mon'][idx]}</span>
                <span className="text-xl font-bold">{day}</span>
                <span className="text-[8px] font-medium uppercase text-slate-400">May</span>
              </button>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-3 pb-8">
            <button className="py-3 px-4 rounded-xl border border-primary bg-primary/5 text-primary text-[11px] font-bold flex items-center justify-between">
              <span>09:00 - 10:00 AM</span>
              <span className="material-icons-round text-sm">check_circle</span>
            </button>
            <button className="py-3 px-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 text-[11px] font-bold">
              10:00 - 11:00 AM
            </button>
            <button className="py-3 px-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 text-[11px] font-bold">
              11:00 - 12:00 PM
            </button>
            <button className="py-3 px-4 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-400 text-[11px] font-bold cursor-not-allowed">
              12:00 - 01:00 PM
            </button>
          </div>
        </section>
      </main>

      <footer className="fixed bottom-[88px] left-1/2 -translate-x-1/2 w-full max-w-[450px] z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-100 dark:border-slate-800 px-6 pt-4 pb-4 flex flex-col gap-4 shadow-[0_-10px_20px_rgba(0,0,0,0.05)]">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider">Estimated Total</span>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-bold text-slate-900 dark:text-white">$30.00</span>
              <span className="text-xs text-slate-400 line-through">$35.00</span>
            </div>
          </div>
          <div className="text-right">
            <span className="text-[8px] text-green-500 font-bold uppercase tracking-widest block">Saving $5.00 today</span>
            <span className="text-[10px] text-slate-400 font-bold">2 items in bag</span>
          </div>
        </div>
        <button
          onClick={handleContinue}
          className="w-full bg-primary text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/30 flex items-center justify-center gap-2 active:scale-95 transition-transform"
        >
          Continue to Payment
          <span className="material-icons-round text-lg">arrow_forward</span>
        </button>
      </footer>
    </div>
  );
};

export default ServiceSelectionScreen;
