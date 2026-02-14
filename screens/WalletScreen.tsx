
import React from 'react';
import { useNavigate } from 'react-router-dom';

const WalletScreen: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen pb-24">
      <header className="flex items-center justify-between px-4 py-12">
        <button onClick={() => navigate(-1)} className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-slate-200/50 transition-colors">
          <span className="material-icons-round text-slate-600">arrow_back_ios_new</span>
        </button>
        <h1 className="text-sm font-bold text-slate-800 dark:text-white uppercase tracking-[0.2em]">My Wallet</h1>
        <button className="w-10 h-10 flex items-center justify-center rounded-full text-primary">
          <span className="material-icons-round">help_outline</span>
        </button>
      </header>

      <main className="px-5">
        <section className="mt-2">
          <div className="bg-gradient-to-br from-[#1e293b] to-[#4299f0] rounded-3xl p-8 shadow-2xl shadow-blue-500/20 text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-white/5 opacity-10 pointer-events-none"></div>
            <div className="flex justify-between items-start relative z-10">
              <div>
                <p className="text-white/70 text-[10px] font-bold uppercase tracking-[0.2em] mb-1">Available Balance</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-light">$</span>
                  <span className="text-5xl font-bold tracking-tight">1,125.50</span>
                </div>
              </div>
              <div className="bg-white/10 backdrop-blur-md p-2 rounded-xl border border-white/20">
                <span className="material-icons-round text-white">account_balance_wallet</span>
              </div>
            </div>
            <button onClick={() => navigate('/add-money')} className="w-full bg-white text-slate-900 font-bold py-4 rounded-2xl mt-8 flex items-center justify-center gap-2 transition-all active:scale-95 shadow-lg relative z-10">
              <span className="material-icons-round text-lg">add</span>
              Top Up Balance
            </button>
          </div>
        </section>

        <section className="mt-10">
          <div className="flex items-center justify-between mb-5 px-1">
            <h2 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Quick Add</h2>
            <span className="text-[10px] font-bold text-primary uppercase cursor-pointer">Custom Amount</span>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {['$50', '$100', '$200'].map((amount, i) => (
              <button key={amount} className={`bg-white dark:bg-slate-800 py-4 rounded-2xl font-bold text-sm transition-all active:scale-95 shadow-sm border ${i === 1 ? 'border-primary border-2 text-primary' : 'border-slate-100 dark:border-slate-800 text-slate-700 dark:text-slate-300'}`}>
                {amount}
              </button>
            ))}
          </div>
        </section>

        <section className="mt-8">
          <button className="w-full bg-primary/5 dark:bg-primary/10 border border-primary/20 p-4 rounded-2xl flex items-center justify-between transition-all active:scale-95">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-white dark:bg-slate-800 rounded-full flex items-center justify-center shadow-sm">
                <span className="material-icons-round text-primary text-xl">card_giftcard</span>
              </div>
              <div className="text-left">
                <h3 className="text-[13px] font-bold text-slate-800 dark:text-white">Refer a Friend & Earn $10 Bonus</h3>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tight">Invite friends to join our service</p>
              </div>
            </div>
            <div className="flex items-center text-primary">
              <span className="text-[9px] font-bold mr-1 uppercase tracking-tighter text-right">Share<br/>Now</span>
              <span className="material-icons-round text-lg">chevron_right</span>
            </div>
          </button>
        </section>

        <section className="mt-10">
          <div className="flex items-center justify-between mb-5 px-1">
            <h2 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Recent Activity</h2>
            <button onClick={() => navigate('/transactions')} className="text-[10px] font-bold text-primary uppercase px-3 py-1 rounded-full bg-primary/10">Filter</button>
          </div>
          <div className="space-y-3">
            {[
              { label: 'Card Deposit', date: 'Oct 12 • 02:45 PM', amount: '+$50.00', positive: true, icon: 'south_west', iconBg: 'bg-green-50 text-green-600' },
              { label: 'Premium Wash', date: 'Oct 10 • 10:20 AM', amount: '-$32.00', positive: false, icon: 'local_laundry_service', iconBg: 'bg-slate-50 text-slate-600' },
              { label: 'Dry Cleaning', date: 'Oct 05 • 04:15 PM', amount: '-$15.00', positive: false, icon: 'dry_cleaning', iconBg: 'bg-slate-50 text-slate-600' }
            ].map((activity, i) => (
              <div key={i} className="flex items-center p-4 bg-white dark:bg-slate-800/50 rounded-2xl shadow-sm border border-slate-50 dark:border-slate-800">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${activity.iconBg}`}>
                  <span className="material-icons-round text-lg">{activity.icon}</span>
                </div>
                <div className="ml-4 flex-1">
                  <h4 className="text-[14px] font-bold text-slate-800 dark:text-white">{activity.label}</h4>
                  <p className="text-[10px] text-slate-400 font-bold">{activity.date}</p>
                </div>
                <div className="text-right">
                  <p className={`font-bold text-sm ${activity.positive ? 'text-green-600' : 'text-slate-800 dark:text-slate-200'}`}>{activity.amount}</p>
                </div>
              </div>
            ))}
          </div>
          <button onClick={() => navigate('/transactions')} className="w-full text-center py-6 text-slate-400 font-bold text-[10px] uppercase tracking-[0.2em] hover:text-primary transition-colors">
            View All Activity
          </button>
        </section>
      </main>
    </div>
  );
};

export default WalletScreen;
