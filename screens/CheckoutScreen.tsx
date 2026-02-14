
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const CheckoutScreen: React.FC = () => {
  const navigate = useNavigate();
  const [isConfirming, setIsConfirming] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'cash' | 'wallet'>('card');

  const handleConfirm = () => {
    if (paymentMethod === 'card') {
      navigate('/card-payment');
      return;
    }

    if (paymentMethod === 'wallet') {
      const confirmed = window.confirm('Are you sure you want to pay using your wallet balance?');
      if (!confirmed) return;
    }

    setIsConfirming(true);
    // Simulate booking process
    setTimeout(() => {
      setIsConfirming(false);
      setIsSuccess(true);
      // Automatically navigate to tracking after success
      setTimeout(() => {
        navigate('/track/ORD-77291');
      }, 2000);
    }, 1500);
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-white dark:bg-slate-900 flex flex-col items-center justify-center p-8 text-center animate-in fade-in duration-500">
        <div className="w-24 h-24 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mb-6">
          <span className="material-icons-round text-green-500 text-5xl">check_circle</span>
        </div>
        <h1 className="text-2xl font-bold mb-2">Booking Confirmed!</h1>
        <p className="text-slate-500 dark:text-slate-400 mb-8">Your laundry is being scheduled. Redirecting you to track your order...</p>
        <div className="w-12 h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
          <div className="h-full bg-primary rounded-full w-full animate-progress origin-left"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-800 dark:text-slate-200 min-h-screen">
      <nav className="sticky top-0 z-40 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-4 h-20 pt-8 flex items-center justify-between">
        <button onClick={() => navigate(-1)} className="w-10 h-10 flex items-center justify-start text-primary">
          <span className="material-icons-round">arrow_back_ios_new</span>
        </button>
        <h1 className="text-lg font-bold tracking-tight">Checkout</h1>
        <div className="w-10"></div>
      </nav>

      <main className="p-4 space-y-4 pb-80">
        {/* Address Section */}
        <section className="bg-white dark:bg-slate-900 rounded-xl p-4 shadow-sm border border-slate-100 dark:border-slate-800">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="material-icons-round text-primary text-sm">location_on</span>
              <h2 className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">Pickup & Delivery Address</h2>
            </div>
            <button className="text-primary text-xs font-bold uppercase tracking-widest">Edit</button>
          </div>
          <div className="flex gap-4">
            <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 bg-slate-100 dark:bg-slate-800">
              <img
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCf0eRRbE8grIfcs2027uxpdO9nWIUGeAb4mOQjnndpLI11oK6qCFHsGjo3NuAphCYK5Oqh3I7ykLs24s1amSPF6BLxM-08LUCzQU1q5qvtwDu64PhWeEdQ0D7xMyT6xnCVIY7lhJREWEmDMGxvSYphMLxh6Zuhb7dl1eeJgLU7Z5DEG93XTr78qhIVkj1QFBsyNsx2OPakRKuTDdjkJxAXnNKviEH0RpyS-Uzpx9uOWg5Ppqtsv4CEiLW2QSlFERGwUsu_l4hX9JRM"
              />
            </div>
            <div className="flex-1">
              <p className="font-bold text-slate-900 dark:text-white text-sm">Home (Apartment 1402)</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mt-1">Silver Tower, Business Bay, Dubai, United Arab Emirates</p>
            </div>
          </div>
        </section>

        {/* Schedule Section */}
        <section className="bg-white dark:bg-slate-900 rounded-xl p-4 shadow-sm border border-slate-100 dark:border-slate-800">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <span className="material-icons-round text-lg">calendar_today</span>
              </div>
              <div>
                <p className="text-sm font-bold">Tomorrow, Oct 24</p>
                <p className="text-[10px] font-bold text-slate-400">Pickup window: 09:00 AM - 11:00 AM</p>
              </div>
            </div>
            <button className="text-primary text-xs font-bold uppercase tracking-widest">Change</button>
          </div>
        </section>

        {/* Payment Method Selection */}
        <section className="bg-white dark:bg-slate-900 rounded-xl p-4 shadow-sm border border-slate-100 dark:border-slate-800">
          <h2 className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-4">Select Payment Method</h2>
          <div className="space-y-2">
            {[
              { id: 'card', label: 'Credit / Debit Card', icon: 'credit_card' },
              { id: 'wallet', label: 'My Wallet', icon: 'account_balance_wallet', sub: 'Balance: AED 1,125.50' },
              { id: 'cash', label: 'Cash on Delivery', icon: 'payments' }
            ].map((method) => (
              <button
                key={method.id}
                onClick={() => setPaymentMethod(method.id as any)}
                className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all ${paymentMethod === method.id ? 'border-primary bg-primary/5' : 'border-slate-100 dark:border-slate-800'}`}
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${paymentMethod === method.id ? 'bg-primary text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-400'}`}>
                  <span className="material-icons-round text-lg">{method.icon}</span>
                </div>
                <div className="flex-1 text-left">
                  <p className="text-sm font-bold">{method.label}</p>
                  {method.sub && <p className="text-[10px] text-slate-400 font-bold">{method.sub}</p>}
                </div>
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${paymentMethod === method.id ? 'border-primary' : 'border-slate-300 dark:border-slate-700'}`}>
                  {paymentMethod === method.id && <div className="w-2.5 h-2.5 rounded-full bg-primary"></div>}
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Items Summary Section */}
        <section className="bg-white dark:bg-slate-900 rounded-xl p-4 shadow-sm border border-slate-100 dark:border-slate-800">
          <h2 className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-4">Service Summary</h2>
          <div className="space-y-4">
            {[
              { label: 'Wash & Fold (Bag)', sub: '2x 5kg Standard Bags', price: 'AED 80.00', icon: 'checkroom' },
              { label: 'Shirts (Ironing)', sub: '5x Items', price: 'AED 25.00', icon: 'dry_cleaning' },
              { label: 'Bedding Set', sub: '1x King Size Set', price: 'AED 45.00', icon: 'bed' }
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-background-light dark:bg-slate-800 rounded-lg flex items-center justify-center">
                    <span className="material-icons-round text-slate-400 text-lg">{item.icon}</span>
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 dark:text-white text-[13px]">{item.label}</p>
                    <p className="text-[10px] text-slate-400 font-bold">{item.sub}</p>
                  </div>
                </div>
                <p className="font-bold text-sm">{item.price}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Bill Details Section */}
        <section className="bg-white dark:bg-slate-900 rounded-xl p-4 shadow-sm border border-slate-100 dark:border-slate-800 space-y-3">
          <div className="flex justify-between text-xs font-bold text-slate-400">
            <span>Subtotal</span>
            <span className="text-slate-800 dark:text-slate-200">AED 150.00</span>
          </div>
          <div className="flex justify-between text-xs font-bold text-slate-400">
            <span>Service Fee</span>
            <span className="text-slate-800 dark:text-slate-200">AED 5.00</span>
          </div>
          <div className="flex justify-between text-xs font-bold text-green-500">
            <span>Discount (FIRST30)</span>
            <span>-AED 15.00</span>
          </div>
          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center">
            <span className="text-lg font-bold">Total Payable</span>
            <span className="text-lg font-bold text-primary">AED 140.00</span>
          </div>
        </section>

        <p className="text-[10px] text-slate-400 text-center px-6 leading-relaxed">
          By clicking Confirm Booking, you agree to our <span className="text-primary font-bold">Terms of Service</span> and <span className="text-primary font-bold">Privacy Policy</span>.
        </p>
      </main>

      {/* Confirm Booking Bar - Constrained width */}
      <div className="fixed bottom-[84px] left-1/2 -translate-x-1/2 w-full max-w-[450px] bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 p-6 z-40 shadow-[0_-15px_30px_rgba(0,0,0,0.1)]">
        <div className="flex items-center justify-between mb-4 px-2">
          <div>
            <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">Amount to Pay</p>
            <p className="text-2xl font-bold text-slate-900 dark:text-white">AED 140.00</p>
          </div>
          <div className="text-right">
            <p className="text-[10px] font-bold text-green-500 uppercase">You saved AED 15.00</p>
            <p className="text-[10px] font-bold text-slate-300 uppercase">Includes VAT</p>
          </div>
        </div>
        <button
          onClick={handleConfirm}
          disabled={isConfirming}
          className={`w-full bg-primary hover:bg-primary/90 text-white font-bold py-5 rounded-xl shadow-lg shadow-primary/30 active:scale-95 transition-all flex items-center justify-center gap-2 ${isConfirming ? 'opacity-70 cursor-wait' : ''}`}
        >
          {isConfirming ? (
            <span className="flex items-center gap-2">
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
              Processing...
            </span>
          ) : (
            <>
              {paymentMethod === 'card' ? 'Add Card Details' : 'Confirm Booking'}
              <span className="material-icons-round text-lg">verified</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default CheckoutScreen;
