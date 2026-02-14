
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const ForgotPasswordScreen: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [isSent, setIsSent] = useState(false);

  const handleReset = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSent(true);
    // Simulate API call
  };

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 flex flex-col px-8">
      <header className="h-12 w-full flex items-center pt-4">
        <button onClick={() => navigate('/login')} className="w-10 h-10 -ml-2 flex items-center justify-center text-slate-400">
          <span className="material-icons-round">arrow_back</span>
        </button>
      </header>

      <div className="flex-1 pt-10">
        {!isSent ? (
          <>
            <div className="mb-10">
              <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Reset Password</h1>
              <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">Enter the email address associated with your account and we'll send you a link to reset your password.</p>
            </div>

            <form onSubmit={handleReset} className="space-y-6">
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
                <div className="relative">
                  <span className="material-icons-round absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">mail_outline</span>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary/50 outline-none transition-all font-medium text-sm"
                    placeholder="name@example.com"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/20 transition-all active:scale-[0.98]"
              >
                Send Reset Link
              </button>
            </form>
          </>
        ) : (
          <div className="flex flex-col items-center text-center pt-10">
            <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mb-6">
              <span className="material-icons-round text-green-500 text-4xl">mark_email_read</span>
            </div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">Email Sent!</h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-10 px-4">
              We have sent a password recovery link to <span className="font-bold text-slate-800 dark:text-slate-200">{email}</span>
            </p>
            <button
              onClick={() => navigate('/login')}
              className="w-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-bold py-4 rounded-xl transition-all active:scale-[0.98]"
            >
              Back to Login
            </button>
          </div>
        )}
      </div>
      
      <div className="pb-12 text-center text-xs text-slate-400">
        Need more help? <a href="#" className="text-primary font-bold">Contact Support</a>
      </div>
    </div>
  );
};

export default ForgotPasswordScreen;
