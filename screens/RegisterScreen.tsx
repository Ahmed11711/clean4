
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../App';

const RegisterScreen: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    mobile: ''
  });

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate registration
    login();
    navigate('/home');
  };

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 flex flex-col px-8">
      <header className="h-12 w-full flex justify-between items-center pt-4">
        <button onClick={() => navigate('/login')} className="w-8 h-8 flex items-center justify-center text-slate-400">
          <span className="material-icons-round">arrow_back</span>
        </button>
        <span className="text-xs font-bold dark:text-white">9:41</span>
        <div className="w-8"></div>
      </header>

      <div className="flex-1 pt-6 pb-10 overflow-y-auto no-scrollbar">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Create Account</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm">Join FreshFlow for premium laundry services delivered to your door.</p>
        </div>

        <form onSubmit={handleRegister} className="space-y-4">
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
            <div className="relative">
              <span className="material-icons-round absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">person_outline</span>
              <input
                required
                type="text"
                className="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary/50 outline-none transition-all font-medium text-sm"
                placeholder="Full Name"
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
            <div className="relative">
              <span className="material-icons-round absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">mail_outline</span>
              <input
                required
                type="email"
                className="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary/50 outline-none transition-all font-medium text-sm"
                placeholder="Email Address"
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Mobile Number</label>
            <div className="relative">
              <span className="material-icons-round absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">phone_iphone</span>
              <input
                required
                type="tel"
                className="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary/50 outline-none transition-all font-medium text-sm"
                placeholder="+971 50 000 0000"
                onChange={(e) => setFormData({...formData, mobile: e.target.value})}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Password</label>
            <div className="relative">
              <span className="material-icons-round absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">lock_outline</span>
              <input
                required
                type="password"
                className="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary/50 outline-none transition-all font-medium text-sm"
                placeholder="••••••••"
                onChange={(e) => setFormData({...formData, password: e.target.value})}
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/20 transition-all active:scale-[0.98] mt-4"
          >
            Create Account
          </button>
        </form>

        <div className="relative py-8">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-200 dark:border-slate-700"></div>
          </div>
          <div className="relative flex justify-center text-xs">
            <span className="bg-white dark:bg-slate-900 px-4 text-slate-400 font-bold uppercase tracking-[0.2em]">OR SIGN UP WITH</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <button onClick={() => handleRegister({preventDefault: () => {}} as any)} className="flex items-center justify-center gap-2 py-3.5 border border-slate-200 dark:border-slate-700 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors active:scale-[0.98]">
            <img
              alt="Google"
              className="w-5 h-5"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBZbWS42yhWfu5xtu_EEXaXKSg_rYz5QM5BWB9Pw2bOnzBm_Ak7jwdU_YUUaEZ7KxbZMXbw1PKgtGpPtgMR36iAXBTQMRZAfVKTwn_veqNzYhuWb5ftNRPkkj5sNuqYsLE4ED2cF3PP2E6X9FAxwhYrgLSbQyBndXIZL9t1u1s8Jk2bilSwADpkXMCibLd_uRGpPybG8IzLKhTx_90v4qTefRW28I0eOerN_ug3LQ4wZLekriYCLzK1GeR2koD0954mUI4YMAMykoiw"
            />
            <span className="text-slate-700 dark:text-slate-200 font-bold text-xs uppercase tracking-wider">Google</span>
          </button>
          <button onClick={() => handleRegister({preventDefault: () => {}} as any)} className="flex items-center justify-center gap-2 py-3.5 bg-black text-white rounded-xl hover:bg-black/90 transition-colors active:scale-[0.98]">
            <span className="material-icons-round text-[20px]">apple</span>
            <span className="font-bold text-xs uppercase tracking-wider">Apple ID</span>
          </button>
        </div>
      </div>

      <div className="pb-10 pt-4 text-center">
        <p className="text-slate-500 dark:text-slate-400 text-sm">
          Already have an account? <button onClick={() => navigate('/login')} className="text-primary font-bold ml-1 hover:underline">Login</button>
        </p>
      </div>
    </div>
  );
};

export default RegisterScreen;
