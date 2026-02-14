
import React from 'react';
import { useNavigate } from 'react-router-dom';

const OffersScreen: React.FC = () => {
  const navigate = useNavigate();

  const allOffers = [
    {
      id: 1,
      title: '50% Off First Wash',
      desc: 'Valid for new customers on all wash and fold services.',
      code: 'FIRST50',
      tag: 'New User',
      color: 'from-blue-500 to-blue-600',
      expiry: 'Ends in 2 days',
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCKbDSORgVfscP4rEEQe8VKfiPSQd3uEjYVqoN9DmIRzDp6AlVmuSmPizJFvfG89rkyeW_lpFcpC0PPhBnULi_c8v6qdKQenaO7p_uTOvnQ3u21FbjgR6ecoQCCSmhoo4dhPN9O2dF-MatTrnbOLryA6R_u7jkJ7MDJP7TFCNKLhITCnCDB2sPo3MmMybLyPDgg3OpbmB4vD_jrujFzgAHXZ1HQo64uS2SQ-6mYmqER2lRsYMTTsK96mZWo0-k1SnGYTZ-sNYb7c1CV'
    },
    {
      id: 2,
      title: 'Wash & Fold Special',
      desc: 'Get up to 5kg of everyday laundry cleaned for just $20.',
      code: 'BUNDLE20',
      tag: 'Bundle Deal',
      color: 'from-purple-500 to-purple-600',
      expiry: 'Valid all week',
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDVIDhSHVvQ-5a56G2Y8KCmkq9ROE86QKWFYcvGkkgYHZYYGiVW815vI2350srnvYFepprtx8-JLgqtMAGH8fEb585u8mtWoKqDH7QJr_KMm5Hcm-W-rAsKPJrB63isp_8ozD5FOdk62MNb8E3iYeFMaZq4WKPPiOVr3QrIgoeExMcquKTb0qPquN56ioegHj0u8Nl63n8mihz-BBe-hGbGMizg7pY1Fwvf8XVHR8-exjMdF3LQ5EmFy0HF3eJchmIoXti0UtrCUNiJ'
    },
    {
      id: 3,
      title: 'Weekend Dry Clean',
      desc: '20% off on all dry cleaning services booked during weekends.',
      code: 'WEEKEND20',
      tag: 'Weekend Special',
      color: 'from-orange-500 to-orange-600',
      expiry: 'Sat - Sun only',
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCL6aP-ENZoNqLZleOnVeRJRNvmk8zHGANq3XgvvmciVI7PrlWUzU9kIia_YtgVweG0llZybiLpMKwA9ol6A1ImKo62l-Iecnp3AXxsjZQu3AugUTO-ltNOiDHJakUjiTO8gRlWmzVPUuNZbcpCNCgtHiWQZK2rjmw8ojS4uOu3kcm0CtecLkhdelhK-Y4KbpuWVuwqUwohOsvbDeFKbHB_3Kwyf9eiBXZyw5ZUbwgAQGSUsppeGN8yrwLUnRLu2wdeZiCwZfBO0oMr'
    },
    {
      id: 4,
      title: 'Refer & Earn',
      desc: 'Invite your friends and get $10 credit in your wallet for each.',
      code: 'INVITE10',
      tag: 'Referral',
      color: 'from-emerald-500 to-emerald-600',
      expiry: 'Ongoing',
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAXR7ToJaEKH2yMXPOL9auJR22i_Ls0qKvkwDfwFbgtft8mqHpXtK4xjeK0mHwtbmyILfKCop5AzD8UtYk0PNzLSohIa1DI9USf5-o-L28gIxqz5jR5Rgyr7kj3ZDlI3e0MHq0SQpv26t9AtVyGPo4CBTktjdXc-7uGnYJIOPFESWZsWndwIXPED097WtZBe7NGuPe5Ijw5g24QPdueetZLvyUDCiWoc6HP0gadz94EVUudrxUAcWm1sQOGKy7t64aHKctEIhoI2wK_'
    }
  ];

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    alert(`Promo code ${code} copied to clipboard!`);
  };

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen pb-10">
      {/* Header */}
      <header className="bg-white dark:bg-slate-900 px-4 pt-12 pb-4 sticky top-0 z-50 shadow-sm border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate(-1)} 
            className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300"
          >
            <span className="material-icons-round">arrow_back</span>
          </button>
          <h1 className="text-xl font-bold tracking-tight">Special Offers</h1>
        </div>
      </header>

      <main className="p-5 space-y-6">
        <div className="bg-primary/10 border border-primary/20 p-4 rounded-2xl flex items-center gap-4">
          <div className="w-12 h-12 bg-white dark:bg-slate-800 rounded-full flex items-center justify-center shadow-sm text-primary">
            <span className="material-icons-round text-2xl">celebration</span>
          </div>
          <div>
            <h3 className="text-sm font-bold">New Year, New Clothes!</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Exclusive deals for 2024 active now.</p>
          </div>
        </div>

        <div className="space-y-5">
          {allOffers.map((offer) => (
            <div 
              key={offer.id} 
              className="bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-md border border-slate-100 dark:border-slate-800 group"
            >
              <div className="relative aspect-[21/9]">
                <img src={offer.img} alt={offer.title} className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-500" />
                <div className="absolute top-4 left-4">
                  <span className={`bg-gradient-to-r ${offer.color} text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full shadow-lg`}>
                    {offer.tag}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white leading-tight">
                    {offer.title}
                  </h2>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
                    {offer.expiry}
                  </span>
                </div>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-6">
                  {offer.desc}
                </p>
                
                <div className="flex items-center gap-3">
                  <div className="flex-1 bg-slate-50 dark:bg-slate-800 border-2 border-dashed border-slate-200 dark:border-slate-700 px-4 py-3 rounded-2xl flex items-center justify-between">
                    <span className="text-sm font-black tracking-[0.2em] text-slate-900 dark:text-white">
                      {offer.code}
                    </span>
                    <button 
                      onClick={() => handleCopyCode(offer.code)}
                      className="text-primary hover:text-primary/80 transition-colors"
                    >
                      <span className="material-icons-round text-lg">content_copy</span>
                    </button>
                  </div>
                  <button 
                    onClick={() => navigate('/home')}
                    className="bg-primary text-white font-bold px-6 py-3.5 rounded-2xl shadow-lg shadow-primary/20 active:scale-95 transition-all text-sm"
                  >
                    Apply
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="pt-4 text-center">
          <p className="text-xs text-slate-400 font-medium">
            New offers are added every Monday. <br/> Stay tuned for more!
          </p>
        </div>
      </main>
    </div>
  );
};

export default OffersScreen;
