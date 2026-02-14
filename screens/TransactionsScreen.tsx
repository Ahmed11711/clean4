
import React from 'react';
import { useNavigate } from 'react-router-dom';

const TransactionsScreen: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen">
      <header className="px-6 pt-12 pb-4 flex items-center justify-between sticky top-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md z-50 border-b border-primary/5">
        <div className="flex items-center space-x-3">
          <button onClick={() => navigate(-1)} className="p-1 -ml-1 hover:bg-primary/10 rounded-full transition-colors">
            <span className="material-icons-round text-primary">arrow_back_ios_new</span>
          </button>
          <h1 className="text-xl font-bold tracking-tight">Transaction History</h1>
        </div>
        <button className="w-10 h-10 flex items-center justify-center bg-primary/10 text-primary rounded-xl">
          <span className="material-icons-round">tune</span>
        </button>
      </header>

      <div className="flex space-x-3 px-6 py-4 overflow-x-auto no-scrollbar">
        <button className="px-5 py-2.5 bg-primary text-white text-[11px] font-bold uppercase rounded-full shadow-lg shadow-primary/30 whitespace-nowrap">All</button>
        {['Payments', 'Deposits', 'Refunds'].map(cat => (
          <button key={cat} className="px-5 py-2.5 bg-white dark:bg-slate-800 text-slate-500 text-[11px] font-bold uppercase rounded-full border border-primary/5 whitespace-nowrap">
            {cat}
          </button>
        ))}
      </div>

      <main className="px-6 pb-32">
        <div className="mt-4">
          <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-4 px-1">October 2023</h3>
          <div className="space-y-3">
            {[
              { title: 'Wallet Top-up', date: 'Oct 12 • 10:30 AM', amount: '+AED 100.00', status: 'Success', icon: 'north_east', bg: 'bg-green-100 text-green-600', badge: 'bg-green-50 text-green-600' },
              { title: 'Laundry Booking #882', date: 'Oct 10 • 02:15 PM', amount: '-AED 45.00', status: 'Visa ****4242', icon: 'south_west', bg: 'bg-slate-100 text-slate-600', badge: 'bg-slate-50 text-slate-400' },
              { title: 'Refund: Booking #870', date: 'Oct 09 • 09:00 AM', amount: '+AED 20.00', status: 'Reversed', icon: 'replay', bg: 'bg-green-100 text-green-600', badge: 'bg-green-50 text-green-600' }
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-white dark:bg-slate-800/50 rounded-xl shadow-sm border border-primary/5">
                <div className="flex items-center space-x-4">
                  <div className={`w-12 h-12 flex items-center justify-center rounded-xl ${item.bg}`}>
                    <span className="material-icons-round text-lg">{item.icon}</span>
                  </div>
                  <div>
                    <p className="font-bold text-[13px]">{item.title}</p>
                    <p className="text-[10px] font-bold text-slate-400">{item.date}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-bold text-sm ${item.amount.startsWith('+') ? 'text-green-600' : 'text-slate-900 dark:text-white'}`}>{item.amount}</p>
                  <p className={`text-[9px] font-bold px-2 py-0.5 rounded-full inline-block mt-1 ${item.badge}`}>{item.status}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10">
          <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-4 px-1">September 2023</h3>
          <div className="space-y-3">
            {[
              { title: 'Dry Cleaning #712', date: 'Sep 28 • 11:45 AM', amount: '-AED 125.00', status: 'Apple Pay', icon: 'south_west', bg: 'bg-slate-100 text-slate-600', badge: 'bg-slate-50 text-slate-400' },
              { title: 'Promotional Credit', date: 'Sep 15 • 06:00 PM', amount: '+AED 10.00', status: 'Voucher', icon: 'north_east', bg: 'bg-green-100 text-green-600', badge: 'bg-blue-50 text-blue-600' }
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-white dark:bg-slate-800/50 rounded-xl shadow-sm border border-primary/5">
                <div className="flex items-center space-x-4">
                  <div className={`w-12 h-12 flex items-center justify-center rounded-xl ${item.bg}`}>
                    <span className="material-icons-round text-lg">{item.icon}</span>
                  </div>
                  <div>
                    <p className="font-bold text-[13px]">{item.title}</p>
                    <p className="text-[10px] font-bold text-slate-400">{item.date}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-bold text-sm ${item.amount.startsWith('+') ? 'text-green-600' : 'text-slate-900 dark:text-white'}`}>{item.amount}</p>
                  <p className={`text-[9px] font-bold px-2 py-0.5 rounded-full inline-block mt-1 ${item.badge}`}>{item.status}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center">
          <p className="text-[10px] font-bold text-slate-400 mb-4 uppercase tracking-widest">Showing transactions for last 3 months</p>
          <button className="w-full py-4 px-6 border-2 border-primary/20 text-primary font-bold text-sm rounded-xl active:scale-95 transition-all">
            Load Older Transactions
          </button>
        </div>
      </main>
    </div>
  );
};

export default TransactionsScreen;
