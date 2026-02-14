
import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const SplashScreen: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/home');
    }, 2500);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="h-screen w-full flex flex-col items-center justify-between py-16 px-8 bg-white dark:bg-slate-900">
      {/* Status Bar simulation */}
      <div className="absolute top-0 w-full px-8 py-4 flex justify-between items-center z-50">
        <span className="text-xs font-bold text-slate-800 dark:text-white">9:41</span>
        <div className="flex gap-1.5 items-center">
          <span className="material-icons-round text-[16px]">signal_cellular_alt</span>
          <span className="material-icons-round text-[16px]">wifi</span>
          <span className="material-icons-round text-[18px]">battery_full</span>
        </div>
      </div>

      <div className="w-full flex flex-col items-center mt-12">
        <div className="w-20 h-20 bg-primary/10 rounded-2xl flex items-center justify-center mb-4">
          <span className="material-icons-round text-primary text-5xl">local_laundry_service</span>
        </div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">FreshFlow</h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm mt-1 font-medium">Premium Laundry Service</p>
      </div>

      <div className="w-full flex-1 flex items-center justify-center relative">
        <div className="absolute w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="relative z-10 w-full max-w-[300px] aspect-square">
          <img
            alt="Professional laundry worker"
            className="w-full h-full object-cover rounded-3xl shadow-lg border-4 border-white dark:border-slate-800"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCL6aP-ENZoNqLZleOnVeRJRNvmk8zHGANq3XgvvmciVI7PrlWUzU9kIia_YtgVweG0llZybiLpMKwA9ol6A1ImKo62l-Iecnp3AXxsjZQu3AugUTO-ltNOiDHJakUjiTO8gRlWmzVPUuNZbcpCNCgtHiWQZK2rjmw8ojS4uOu3kcm0CtecLkhdelhK-Y4KbpuWVuwqUwohOsvbDeFKbHB_3Kwyf9eiBXZyw5ZUbwgAQGSUsppeGN8yrwLUnRLu2wdeZiCwZfBO0oMr"
          />
          <div className="absolute -bottom-4 -right-4 bg-white dark:bg-slate-800 p-3 rounded-2xl shadow-xl flex items-center gap-2 border border-slate-100 dark:border-slate-700">
            <div className="bg-green-500 w-2 h-2 rounded-full animate-pulse"></div>
            <span className="text-[10px] font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wider">Expert Care</span>
          </div>
        </div>
      </div>

      <div className="w-full flex flex-col items-center gap-8 mb-4">
        <div className="text-center">
          <h2 className="text-lg font-semibold text-slate-800 dark:text-white">Freshness delivered.</h2>
          <p className="text-slate-400 dark:text-slate-500 text-sm">Professional care for your favorite clothes</p>
        </div>
        <div className="w-48 h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
          <div className="h-full bg-primary rounded-full w-2/3 animate-pulse opacity-70"></div>
        </div>
      </div>

      <div className="absolute bottom-10">
        <span className="text-[10px] font-bold text-slate-300 dark:text-slate-600 uppercase tracking-[0.2em]">Justlife Network</span>
      </div>
    </div>
  );
};

export default SplashScreen;
