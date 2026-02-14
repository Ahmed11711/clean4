
import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';

const OrderDetailScreen: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen pb-24">
      {/* Header */}
      <header className="bg-white dark:bg-slate-900 px-4 pt-12 pb-4 sticky top-0 z-50 border-b border-slate-100 dark:border-slate-800 flex items-center">
        <button onClick={() => navigate(-1)} className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300">
          <span className="material-icons-round">arrow_back</span>
        </button>
        <h1 className="flex-1 text-center font-bold text-lg">Order Details</h1>
        <div className="w-10"></div>
      </header>

      <main className="p-5 space-y-6">
        {/* Status Banner */}
        <div className="bg-green-500 rounded-3xl p-6 text-white shadow-lg shadow-green-500/20 relative overflow-hidden">
          <div className="absolute -right-8 -top-8 w-32 h-32 bg-white/10 rounded-full"></div>
          <div className="relative z-10 flex justify-between items-center">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest opacity-80 mb-1">Status</p>
              <h2 className="text-2xl font-bold">Successfully Completed</h2>
            </div>
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
              <span className="material-icons-round text-2xl">task_alt</span>
            </div>
          </div>
        </div>

        {/* Order Info Card */}
        <section className="bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-sm border border-slate-100 dark:border-slate-800 space-y-6">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Order ID</p>
              <h3 className="font-bold text-slate-900 dark:text-white uppercase tracking-tighter">{id || 'ORD-8821'}</h3>
            </div>
            <button className="bg-primary/10 text-primary text-[10px] font-bold px-4 py-2 rounded-xl uppercase tracking-widest">Reorder</button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Date</p>
              <p className="text-xs font-bold">Oct 24, 2023</p>
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Service</p>
              <p className="text-xs font-bold">Wash & Fold</p>
            </div>
          </div>
        </section>

        {/* Summary Items */}
        <section className="space-y-4">
          <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] px-1">Items Summary</h4>
          <div className="bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-slate-100 dark:border-slate-800 divide-y divide-slate-50 dark:divide-slate-800">
            {[
              { name: 'Wash & Fold (Bag)', qty: '2x 5kg', price: '$24.00' },
              { name: 'Ironing (Shirts)', qty: '5 Items', price: '$8.00' }
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between p-5">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-slate-50 dark:bg-slate-800 rounded-xl flex items-center justify-center">
                    <span className="material-icons-round text-slate-400 text-lg">checkroom</span>
                  </div>
                  <div>
                    <p className="text-sm font-bold">{item.name}</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase">{item.qty}</p>
                  </div>
                </div>
                <p className="font-bold text-slate-900 dark:text-white text-sm">{item.price}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Delivery Info */}
        <section className="bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-sm border border-slate-100 dark:border-slate-800 space-y-4">
          <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Delivery Details</h4>
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-slate-50 dark:bg-slate-800 flex items-center justify-center flex-shrink-0">
              <span className="material-icons-round text-primary">location_on</span>
            </div>
            <div>
              <p className="text-sm font-bold">Home</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">Silver Tower, Business Bay, Dubai, UAE</p>
            </div>
          </div>
        </section>

        {/* Payment Summary */}
        <section className="bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-sm border border-slate-100 dark:border-slate-800 space-y-3">
          <div className="flex justify-between text-xs font-bold text-slate-400">
            <span>Subtotal</span>
            <span className="text-slate-900 dark:text-white">$32.00</span>
          </div>
          <div className="flex justify-between text-xs font-bold text-slate-400">
            <span>Service Fee</span>
            <span className="text-slate-900 dark:text-white">$0.00</span>
          </div>
          <div className="pt-3 border-t border-slate-50 dark:border-slate-800 flex justify-between items-center">
            <span className="text-lg font-bold">Total Paid</span>
            <div className="text-right">
              <p className="text-lg font-bold text-primary">$32.00</p>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">via Wallet</p>
            </div>
          </div>
        </section>

        <button className="w-full py-5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold rounded-2xl shadow-xl shadow-black/10 flex items-center justify-center gap-3 active:scale-95 transition-all">
          <span className="material-icons-round text-lg">download</span>
          Download Receipt
        </button>
      </main>
    </div>
  );
};

export default OrderDetailScreen;
