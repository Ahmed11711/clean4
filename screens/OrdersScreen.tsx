
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const OrdersScreen: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'active' | 'past'>('active');
  const [isExtending, setIsExtending] = useState(false);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [estimatedTime, setEstimatedTime] = useState('00:42:18');

  const timeOptions = [
    { label: '30m', value: '30 mins', cost: '+$2', full: '30 Minutes' },
    { label: '1h', value: '1 hour', cost: '+$4', full: '1 Hour' },
    { label: '2h', value: '2 hours', cost: '+$7', full: '2 Hours' },
    { label: '4h', value: '4 hours', cost: '+$12', full: '4 Hours' }
  ];

  const handleExtendClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsExtending(!isExtending);
  };

  const confirmExtension = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedTime) {
      // Simulate time update
      setEstimatedTime('01:12:18'); 
      alert(`Duration extended by ${selectedTime}. Total cost updated.`);
      setIsExtending(false);
      setSelectedTime(null);
    }
  };

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen pb-32">
      <header className="px-6 pt-16 pb-6">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Orders</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">Track and manage your laundry</p>
      </header>

      {/* Tabs */}
      <div className="px-6 mb-8">
        <div className="bg-slate-200/50 dark:bg-slate-800 p-1.5 rounded-2xl flex">
          <button 
            onClick={() => setActiveTab('active')}
            className={`flex-1 py-3 rounded-xl text-sm font-bold uppercase tracking-wider transition-all ${
              activeTab === 'active' 
                ? 'bg-white dark:bg-primary shadow-lg text-primary dark:text-white' 
                : 'text-slate-500 dark:text-slate-400'
            }`}
          >
            Active
          </button>
          <button 
            onClick={() => setActiveTab('past')}
            className={`flex-1 py-3 rounded-xl text-sm font-bold uppercase tracking-wider transition-all ${
              activeTab === 'past' 
                ? 'bg-white dark:bg-primary shadow-lg text-primary dark:text-white' 
                : 'text-slate-500 dark:text-slate-400'
            }`}
          >
            Past Orders
          </button>
        </div>
      </div>

      <div className="px-6 space-y-6">
        {activeTab === 'active' ? (
          <>
            <div className="flex items-center justify-between">
              <h2 className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">Active Processing</h2>
              <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse shadow-[0_0_8px_rgba(66,153,240,0.6)]"></span>
            </div>

            {/* Main Active Order Card */}
            <div
              className="bg-white dark:bg-slate-900 rounded-3xl shadow-xl shadow-primary/5 overflow-hidden border border-primary/10 transition-all active:scale-[0.99]"
            >
              <div className="p-5">
                <div onClick={() => navigate('/track/ORD-77291')} className="cursor-pointer">
                  <div className="flex justify-between items-start mb-6">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center">
                        <span className="material-icons-round text-primary text-2xl">local_laundry_service</span>
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-900 dark:text-white text-base">Executive Suite Clean</h3>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tight mt-0.5">Order #ORD-77291 • 12 Items</p>
                      </div>
                    </div>
                    <span className="bg-primary/10 text-primary text-[8px] font-bold px-2.5 py-1.5 rounded-full uppercase tracking-widest border border-primary/10">In Progress</span>
                  </div>

                  <div className="flex items-center justify-between mb-8 px-2 relative">
                    <div className="absolute top-[13px] left-1/2 -translate-x-1/2 h-[2px] w-[80%] bg-slate-100 dark:bg-slate-800 z-0"></div>
                    <div className="absolute top-[13px] left-[10%] h-[2px] w-[40%] bg-primary z-0"></div>

                    <div className="flex flex-col items-center space-y-2 z-10 w-1/4">
                      <div className="w-6 h-6 rounded-full bg-primary border-4 border-white dark:border-slate-900"></div>
                      <span className="text-[8px] text-slate-400 font-bold uppercase">Picked</span>
                    </div>
                    <div className="flex flex-col items-center space-y-2 z-10 w-1/4">
                      <div className="w-7 h-7 rounded-full border-4 border-primary bg-white dark:bg-slate-900 flex items-center justify-center">
                        <div className="w-2 h-2 bg-primary rounded-full"></div>
                      </div>
                      <span className="text-[8px] text-primary font-bold uppercase">Washing</span>
                    </div>
                    <div className="flex flex-col items-center space-y-2 z-10 w-1/4">
                      <div className="w-6 h-6 rounded-full bg-slate-200 dark:bg-slate-800 border-4 border-white dark:border-slate-900"></div>
                      <span className="text-[8px] text-slate-400 font-bold uppercase">Ready</span>
                    </div>
                  </div>

                  <div className="bg-slate-900 rounded-2xl p-6 mb-5 text-center shadow-lg shadow-black/20">
                    <p className="text-[9px] font-bold text-primary uppercase tracking-[0.3em] mb-2 opacity-80">Estimated Completion</p>
                    <div className="text-4xl font-bold text-white tracking-widest tabular-nums">{estimatedTime}</div>
                    <div className="mt-3 flex items-center justify-center space-x-2 text-slate-400 text-[10px] font-bold">
                      <span className="material-icons-round text-xs">schedule</span>
                      <span className="uppercase tracking-widest opacity-70">Pickup 4:30 PM Today</span>
                    </div>
                  </div>
                </div>

                {/* Inline Expansion Area */}
                <div className={`overflow-hidden transition-all duration-500 ease-in-out ${isExtending ? 'max-h-64 opacity-100 mb-4' : 'max-h-0 opacity-0'}`}>
                  <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-dashed border-slate-200 dark:border-slate-700">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center mb-4">Select Additional Processing Time</p>
                    <div className="grid grid-cols-4 gap-2 mb-4">
                      {timeOptions.map((opt) => (
                        <button
                          key={opt.value}
                          onClick={(e) => { e.stopPropagation(); setSelectedTime(opt.value); }}
                          className={`flex flex-col items-center justify-center py-3 rounded-xl border-2 transition-all ${
                            selectedTime === opt.value 
                              ? 'border-primary bg-primary text-white shadow-md' 
                              : 'border-slate-100 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                          }`}
                        >
                          <span className="text-xs font-bold">{opt.label}</span>
                          <span className={`text-[8px] mt-0.5 ${selectedTime === opt.value ? 'text-white/80' : 'text-slate-400'}`}>{opt.cost}</span>
                        </button>
                      ))}
                    </div>
                    <button
                      disabled={!selectedTime}
                      onClick={confirmExtension}
                      className={`w-full py-3 rounded-xl font-bold text-[10px] uppercase tracking-[0.2em] transition-all ${
                        selectedTime 
                          ? 'bg-primary text-white shadow-lg' 
                          : 'bg-slate-200 dark:bg-slate-700 text-slate-400 cursor-not-allowed'
                      }`}
                    >
                      Confirm Extra Time
                    </button>
                  </div>
                </div>

                <button 
                  onClick={handleExtendClick}
                  className={`w-full font-bold py-4 rounded-2xl flex items-center justify-center space-x-2 transition-all active:scale-95 ${
                    isExtending 
                      ? 'bg-slate-100 dark:bg-slate-800 text-slate-500' 
                      : 'bg-primary text-white shadow-lg shadow-primary/30'
                  }`}
                >
                  <span className="material-icons-round text-lg">{isExtending ? 'close' : 'more_time'}</span>
                  <span className="text-sm uppercase tracking-widest">{isExtending ? 'Cancel Extension' : 'Extend Duration'}</span>
                </button>
              </div>
            </div>

            <div 
              onClick={() => navigate('/order-detail/ORD-SCHEDULED')}
              className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-100 dark:border-slate-800 flex justify-between items-center shadow-sm cursor-pointer active:scale-[0.98] transition-all"
            >
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-slate-50 dark:bg-slate-800 rounded-xl flex items-center justify-center">
                  <span className="material-icons-round text-slate-400 text-2xl">dry_cleaning</span>
                </div>
                <div>
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white">Wash & Fold</h3>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">Scheduled for Tomorrow</p>
                </div>
              </div>
              <button className="text-primary text-[10px] font-bold border-2 border-primary/20 px-5 py-2.5 rounded-xl uppercase tracking-widest">Details</button>
            </div>
          </>
        ) : (
          <div className="space-y-4 animate-in fade-in duration-300">
            <h2 className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">Past Orders</h2>
            {[
              { id: 'ORD-8821', name: 'Weekly Refresh', date: 'Oct 24 • $32.00', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAqXxUamG7gnEfxbxMixnH2l_7jzOHXXnXC6L3vqcnb6DuGP0Nz8yKUeD68RfpH9d176-_16m8al8QeWzm4Yd-tXyCkrOCYlCmNmyOncCslAJroL9ijdR81XL9pp7X_mDL1bGdo1cNj0WNQc9nGB5LlsS6ng1nW2zp2EjVpymLBxTZ3W1OzmlHHMB4FJme4a9M5dTr3BP1usoZSDW7ZXbZhHjkRhBHz7x2IxT-yzzaQK1UikszJ7OZ-YcWWGHOAoQHU6Czu6JqNPABv' },
              { id: 'ORD-8819', name: 'Formal Wear', date: 'Oct 18 • $55.50', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAw2J1ju2dHoXcB88JBivSL5P5m3e5ctAUEXvVXcy4l9hj-SlUDdAe-pgpyEliNvW4vtvcCF6druPbbtND1Eo5ISWzIg_jSqFHsuvOJ2PIfVsSHQ_yqnEj7L9gQBz9KH7NR98jbQkxYJNnD81zWgkIbOXT4HDrfsaTQr5pSOY751yEadKU7vdMfXghSxioVImTwbIdrJR5KntyTcuMujzYtbc3kBJvSiioJddMfATZShYz_x1nx6pmSp4zMxdadNNailVEdBuc6KL43' },
              { id: 'ORD-8790', name: 'Curtain Care', date: 'Sep 30 • $120.00', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCL6aP-ENZoNqLZleOnVeRJRNvmk8zHGANq3XgvvmciVI7PrlWUzU9kIia_YtgVweG0llZybiLpMKwA9ol6A1ImKo62l-Iecnp3AXxsjZQu3AugUTO-ltNOiDHJakUjiTO8gRlWmzVPUuNZbcpCNCgtHiWQZK2rjmw8ojS4uOu3kcm0CtecLkhdelhK-Y4KbpuWVuwqUwohOsvbDeFKbHB_3Kwyf9eiBXZyw5ZUbwgAQGSUsppeGN8yrwLUnRLu2wdeZiCwZfBO0oMr' }
            ].map((h, i) => (
              <div 
                key={i} 
                onClick={() => navigate(`/order-detail/${h.id}`)}
                className="bg-white dark:bg-slate-900/50 rounded-2xl p-4 flex items-center justify-between border border-slate-50 dark:border-slate-800/50 shadow-sm cursor-pointer active:scale-[0.98] transition-all"
              >
                <div className="flex items-center space-x-4">
                  <img alt="" className="w-12 h-12 rounded-xl object-cover grayscale opacity-60" src={h.img} />
                  <div>
                    <h4 className="font-bold text-sm dark:text-slate-200">{h.name}</h4>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">{h.date}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-[9px] font-bold text-slate-300 uppercase tracking-widest">Completed</span>
                  <button className="text-slate-300 dark:text-slate-600">
                    <span className="material-icons-round">chevron_right</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {activeTab === 'active' && (
        <div className="px-6 mt-12 text-center pb-12">
           <p className="text-[10px] font-bold text-slate-300 uppercase tracking-[0.3em]">FreshFlow Premium Care</p>
        </div>
      )}
    </div>
  );
};

export default OrdersScreen;
