
import React from 'react';
import { useNavigate } from 'react-router-dom';

const TrackOrderScreen: React.FC = () => {
  const navigate = useNavigate();

  const statusMigration = [
    { status: 'Order Placed', time: '10:30 AM', desc: 'We have received your order', completed: true, current: false },
    { status: 'Driver Assigned', time: '10:45 AM', desc: 'Ahmed R. is on the way to pick up', completed: true, current: false },
    { status: 'Picking Up', time: 'In Progress', desc: 'Driver is 5 mins away from your location', completed: false, current: true },
    { status: 'At Facility', time: 'Pending', desc: 'Cleaning & treatment will start soon', completed: false, current: false },
    { status: 'Delivered', time: 'Expected 5:00 PM', desc: 'Delivered to your doorstep', completed: false, current: false },
  ];

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen flex flex-col relative overflow-hidden">
      {/* Fixed Header */}
      <header className="pt-16 pb-4 px-6 flex items-center justify-between sticky top-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md z-50 border-b border-slate-100 dark:border-slate-800">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors">
          <span className="material-icons-round text-slate-800 dark:text-white">arrow_back_ios_new</span>
        </button>
        <div className="flex flex-col items-center">
          <h1 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-widest">Track Order</h1>
          <span className="text-[10px] font-bold text-primary">#ORD-77291</span>
        </div>
        <button className="w-10 h-10 flex items-center justify-center rounded-full bg-primary/10 text-primary">
          <span className="material-icons-round text-xl">help_outline</span>
        </button>
      </header>

      {/* Map Background Section */}
      <div className="relative h-[45vh] w-full bg-slate-200 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuCch3-tPmDnoRqS-tDfBOhYrSW-DnDyK0kNrKMKp2-hpWmv1sVANMtIlRe25wiDpHxLX03G_Lhx62xo4qQayn3Lse_1-YQ-nCIIKfAOoDy_AOqvNqsJMYXvk4Y1ncMm4pfrv2l8Gya0HicvmviQ0NKTzXiPR0MksGEuvqJuZmHWUio_aYRFU6dPy00IZ-122xcl4rgbfhpyTPZ7GbG19oQ76QOFNlzVAsmnL1cNlQgT2MZFOkPdCS_2dPPhRCt-g92sah3DQR9NEojz')` }}
        ></div>
        
        {/* Destination Marker */}
        <div className="absolute top-[40%] left-[45%]">
          <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center shadow-xl border-4 border-white animate-bounce">
            <span className="material-icons-round text-white text-sm">home</span>
          </div>
        </div>

        {/* Driver Live Marker */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-12">
          <div className="relative">
            <div className="absolute -inset-6 bg-primary/20 rounded-full animate-ping"></div>
            <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center shadow-xl border-4 border-white z-10">
              <span className="material-icons-round text-white">directions_car</span>
            </div>
          </div>
        </div>

        {/* Driver Info Floating Card */}
        <div className="absolute bottom-12 left-6 right-6 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md rounded-2xl shadow-2xl p-4 flex items-center border border-slate-100 dark:border-slate-800 z-20">
          <div className="relative">
            <img alt="Ahmed" className="w-12 h-12 rounded-full object-cover border-2 border-primary/20" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBIFHTeksYoSGk8XuKbfmZP_MbKROXOn2ixVbk4uQgeADRYNpRv5TScmMDYbfwfEmLaOlcmPNYvG7T7Jb0frLacbEuqTRYS8oCE6sAQFV6m2OiTPXhCTdTAMZuqCXx1CYMVYSFWvUh-aHE7KDwVlT3abHSth7ASkY26wu43WbnJdM8zZvmlhTYVDkKSC8Ys6jXJuEBW9SaKzP3siLfl54Ouz6tza26lePjKsPktB_nc1hwescdCfkFQNyzqwL0cHoTniscW4hpFVPv1" />
            <div className="absolute bottom-0 right-0 bg-green-500 w-3.5 h-3.5 rounded-full border-2 border-white dark:border-slate-900"></div>
          </div>
          <div className="ml-4 flex-grow">
            <h3 className="font-bold text-slate-900 dark:text-white text-sm">Ahmed R.</h3>
            <div className="flex items-center text-[9px] font-bold text-slate-400 mt-0.5 uppercase tracking-tight">
              <span className="material-icons-round text-yellow-400 text-[10px] mr-0.5">star</span>
              <span className="text-slate-700 dark:text-slate-300 mr-2">4.9</span>
              <span className="opacity-70">Toyota Corolla • White</span>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="w-9 h-9 rounded-full bg-primary/10 text-primary flex items-center justify-center active:scale-95 transition-all">
              <span className="material-icons-round text-lg">chat_bubble</span>
            </button>
            <button className="w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center shadow-lg shadow-primary/30 active:scale-95 transition-all">
              <span className="material-icons-round text-lg">call</span>
            </button>
          </div>
        </div>
      </div>

      {/* Status Migration Detail Panel (Bottom Sheet) */}
      <main className="flex-grow bg-white dark:bg-slate-900 rounded-t-[2.5rem] shadow-[0_-15px_40px_rgba(0,0,0,0.1)] z-30 -mt-6 p-6 overflow-y-auto no-scrollbar pb-32">
        <div className="w-12 h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full mx-auto mb-8"></div>
        
        <div className="flex justify-between items-start mb-10">
          <div>
            <span className="text-[10px] font-bold text-primary uppercase tracking-[0.2em] block mb-1">Estimated Arrival</span>
            <p className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">In 5 Minutes</p>
          </div>
          <div className="bg-slate-50 dark:bg-slate-800 px-4 py-2 rounded-xl text-center border border-slate-100 dark:border-slate-700">
             <span className="block text-[8px] font-bold text-slate-400 uppercase">OTP</span>
             <span className="block text-sm font-bold tracking-widest text-primary">4892</span>
          </div>
        </div>

        {/* Vertical Migration Timeline */}
        <section className="space-y-8 relative">
          <div className="absolute left-[15px] top-4 bottom-4 w-[2px] bg-slate-100 dark:bg-slate-800 z-0"></div>
          
          {statusMigration.map((item, i) => (
            <div key={i} className="flex gap-6 relative z-10">
              <div className="flex flex-col items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center border-4 border-white dark:border-slate-900 shadow-sm ${
                  item.completed ? 'bg-primary text-white' : 
                  item.current ? 'bg-white dark:bg-slate-900 border-primary ring-2 ring-primary/20' : 
                  'bg-slate-100 dark:bg-slate-800 text-slate-300'
                }`}>
                  {item.completed ? (
                    <span className="material-icons-round text-sm">check</span>
                  ) : item.current ? (
                    <div className="w-2.5 h-2.5 bg-primary rounded-full animate-pulse"></div>
                  ) : (
                    <div className="w-2 h-2 bg-slate-300 dark:bg-slate-700 rounded-full"></div>
                  )}
                </div>
              </div>
              <div className="flex-1 -mt-1">
                <div className="flex justify-between items-baseline mb-1">
                  <h4 className={`text-sm font-bold ${item.current ? 'text-primary' : 'text-slate-800 dark:text-slate-200'}`}>{item.status}</h4>
                  <span className="text-[10px] font-bold text-slate-400">{item.time}</span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium leading-snug">{item.desc}</p>
              </div>
            </div>
          ))}
        </section>

        {/* Order Items Summary */}
        <section className="mt-12 pt-10 border-t border-slate-50 dark:border-slate-800">
          <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-6 px-1">Order Details</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl">
              <div className="flex items-center">
                <div className="w-10 h-10 rounded-xl bg-white dark:bg-slate-800 flex items-center justify-center shadow-sm mr-4">
                  <span className="material-icons-round text-slate-400 text-lg">checkroom</span>
                </div>
                <div>
                  <span className="block text-sm font-bold text-slate-800 dark:text-slate-200">Executive Shirts</span>
                  <span className="text-[10px] text-slate-400 font-bold uppercase">Wash & Iron</span>
                </div>
              </div>
              <span className="font-bold text-slate-900 dark:text-white text-sm">x 5</span>
            </div>
            <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl">
              <div className="flex items-center">
                <div className="w-10 h-10 rounded-xl bg-white dark:bg-slate-800 flex items-center justify-center shadow-sm mr-4">
                  <span className="material-icons-round text-slate-400 text-lg">dry_cleaning</span>
                </div>
                <div>
                  <span className="block text-sm font-bold text-slate-800 dark:text-slate-200">Formal Trousers</span>
                  <span className="text-[10px] text-slate-400 font-bold uppercase">Dry Cleaning</span>
                </div>
              </div>
              <span className="font-bold text-slate-900 dark:text-white text-sm">x 2</span>
            </div>
          </div>
        </section>

        <section className="mt-10 pb-4">
           <button className="w-full py-5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold rounded-2xl flex items-center justify-center gap-3 active:scale-95 transition-all shadow-xl">
            <span className="text-sm uppercase tracking-widest">Need Assistance?</span>
            <span className="material-icons-round text-lg">support_agent</span>
          </button>
        </section>
      </main>
    </div>
  );
};

export default TrackOrderScreen;
