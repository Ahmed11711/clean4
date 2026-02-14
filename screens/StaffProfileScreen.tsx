
import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

const StaffProfileScreen: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [userReview, setUserReview] = useState('');
  const [userRating, setUserRating] = useState(5);
  const [reviews, setReviews] = useState([
    { name: 'Jessica M.', time: '2 days ago', body: '"Sarah did an amazing job with my wedding dress preservation. Extremely professional and careful."', rating: 5 },
    { name: 'Robert K.', time: '1 week ago', body: '"The only person I trust with my silk shirts. She knows exactly how to handle high-end items."', rating: 5 }
  ]);

  const handleSubmitReview = () => {
    if (userReview.trim()) {
      setReviews([{
        name: 'You',
        time: 'Just now',
        body: `"${userReview}"`,
        rating: userRating
      }, ...reviews]);
      setUserReview('');
      setShowReviewForm(false);
    }
  };

  return (
    <div className="font-display bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 min-h-screen">
      <header className="h-12 w-full flex items-center justify-between px-6 pt-12 sticky top-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md z-40">
        <span className="text-xs font-bold">9:41</span>
        <div className="flex space-x-1.5 items-center">
          <span className="material-icons-round text-base">signal_cellular_alt</span>
          <span className="material-icons-round text-base">wifi</span>
          <span className="material-icons-round text-base">battery_full</span>
        </div>
      </header>

      <nav className="sticky top-12 z-30 bg-white dark:bg-background-dark border-b border-slate-100 dark:border-slate-800 px-4 py-4 flex items-center">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors">
          <span className="material-icons-round text-slate-600 dark:text-slate-400">arrow_back_ios_new</span>
        </button>
        <h1 className="flex-1 text-center font-bold text-lg mr-10">Staff Profile</h1>
      </nav>

      <main className="pb-72">
        <section className="bg-white dark:bg-slate-900 pt-10 pb-12 px-6 text-center border-b border-slate-100 dark:border-slate-800 shadow-sm">
          <div className="relative inline-block mb-8">
            <div className="w-32 h-32 rounded-full ring-[12px] ring-primary/5 overflow-hidden mx-auto shadow-2xl">
              <img
                alt="Sarah J."
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBXvfcORoARSJgumQDwWOBDM2EJzsjIZi9G1FOrEOPfngZoUQImvjQ8i2APa3Tod6Q2-7tfPWE15df5-Q6SIMeI-eWigJspikfQFDU32RIt058dkdI_Np06iwKnQfLm70Mldxrt_A2gblhruVYKpoa9eLA4B90PH_X9RHX4fPLQzFrfmWAFukHUu0bT8CP1JFgRaKtXtLP8oSNU37kXEDgKXlVf6OSUMkL8oyA_sd1G0FVy8kf6v0aUST6v-atmLwRHErd1CRb9SgI_"
              />
            </div>
            <div className="absolute bottom-1 right-1 bg-primary text-white p-2 rounded-full border-4 border-white dark:border-slate-900 flex items-center justify-center shadow-lg">
              <span className="material-icons-round text-xs">verified</span>
            </div>
          </div>
          <h2 className="text-3xl font-bold mb-2 tracking-tight">Sarah J.</h2>
          <div className="flex items-center justify-center space-x-1 mb-8">
            <span className="material-icons-round text-yellow-400 text-lg">star</span>
            <span className="font-bold text-lg">4.9</span>
            <span className="text-slate-400 text-[13px] font-bold ml-1 uppercase opacity-70 tracking-tight">(1,240 completed orders)</span>
          </div>

          <div className="grid grid-cols-2 gap-5 max-w-xs mx-auto">
            <div className="bg-primary/5 dark:bg-primary/10 p-5 rounded-2xl text-center border border-primary/10">
              <span className="block text-primary font-bold text-xl">5+ Years</span>
              <span className="text-slate-400 dark:text-slate-500 text-[9px] font-bold uppercase tracking-[0.2em] mt-1">Experience</span>
            </div>
            <div className="bg-primary/5 dark:bg-primary/10 p-5 rounded-2xl text-center border border-primary/10">
              <span className="block text-primary font-bold text-xl">99%</span>
              <span className="text-slate-400 dark:text-slate-500 text-[9px] font-bold uppercase tracking-[0.2em] mt-1">Satisfaction</span>
            </div>
          </div>
        </section>

        <section className="mt-4 bg-white dark:bg-slate-900 px-6 py-10">
          <h3 className="text-xl font-bold mb-5 flex items-center tracking-tight">
            <span className="material-icons-round text-primary mr-3">info</span>
            About Sarah
          </h3>
          <p className="text-slate-500 dark:text-slate-400 leading-relaxed font-medium mb-8 text-[15px]">
            Sarah is a seasoned laundry professional specializing in high-end garment care and delicate textiles. With over 5 years of experience in the industry, she has mastered the art of stain removal and preservation.
          </p>
          <div className="space-y-4">
            <h4 className="text-[10px] font-bold text-slate-300 uppercase tracking-[0.3em]">Specialties</h4>
            <div className="flex flex-wrap gap-2">
              {['Delicate Fabrics', 'Stain Treatment', 'Eco-Friendly Cleaning'].map(s => (
                <span key={s} className="bg-slate-50 dark:bg-slate-800 px-4 py-2 rounded-xl text-xs font-bold border border-slate-100 dark:border-slate-800 text-slate-600 dark:text-slate-300">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Review Form Toggle Section */}
        <section className="px-6 py-6">
           {!showReviewForm ? (
             <button 
               onClick={() => setShowReviewForm(true)}
               className="w-full py-4 border-2 border-primary/20 text-primary font-bold rounded-2xl flex items-center justify-center gap-2 hover:bg-primary/5 transition-colors"
             >
               <span className="material-icons-round">rate_review</span>
               Write a Review
             </button>
           ) : (
             <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-primary/20 shadow-xl animate-in fade-in slide-in-from-bottom-4 duration-300">
                <div className="flex justify-between items-center mb-4">
                  <h4 className="font-bold">Your Experience</h4>
                  <button onClick={() => setShowReviewForm(false)} className="text-slate-400">
                    <span className="material-icons-round">close</span>
                  </button>
                </div>
                <div className="flex justify-center gap-2 mb-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button key={star} onClick={() => setUserRating(star)}>
                      <span className={`material-icons-round text-3xl ${star <= userRating ? 'text-yellow-400' : 'text-slate-200'}`}>star</span>
                    </button>
                  ))}
                </div>
                <textarea 
                  className="w-full p-4 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-sm focus:ring-2 focus:ring-primary/50 outline-none h-24 mb-4"
                  placeholder="Share your experience with Sarah..."
                  value={userReview}
                  onChange={(e) => setUserReview(e.target.value)}
                />
                <button 
                  onClick={handleSubmitReview}
                  className="w-full bg-primary text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/20 active:scale-95 transition-all"
                >
                  Submit Review
                </button>
             </div>
           )}
        </section>

        <section className="mt-4 bg-white dark:bg-slate-900 py-10">
          <div className="px-6 flex items-center justify-between mb-8">
            <h3 className="text-xl font-bold tracking-tight">Recent Reviews</h3>
            <button className="text-primary font-bold text-sm uppercase tracking-wider">View All</button>
          </div>
          <div className="flex overflow-x-auto no-scrollbar space-x-5 px-6 snap-x">
            {reviews.map((review, i) => (
              <div key={i} className="min-w-[300px] snap-center bg-slate-50 dark:bg-slate-800/50 p-6 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-sm">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="font-bold text-base">{review.name}</p>
                    <p className="text-[10px] font-bold text-slate-400 mt-0.5 uppercase tracking-tighter">{review.time}</p>
                  </div>
                  <div className="flex text-yellow-400">
                    {Array(5).fill(0).map((_, idx) => (
                      <span key={idx} className={`material-icons-round text-sm ${idx < review.rating ? 'text-yellow-400' : 'text-slate-200'}`}>star</span>
                    ))}
                  </div>
                </div>
                <p className="text-[13px] text-slate-600 dark:text-slate-400 italic font-medium leading-relaxed">{review.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-8 px-6 space-y-4">
          <div className="flex items-center space-x-5 bg-white/50 dark:bg-slate-900/50 p-5 rounded-2xl border-2 border-dashed border-slate-100 dark:border-slate-800">
            <div className="w-12 h-12 bg-green-50 dark:bg-green-900/20 rounded-2xl flex items-center justify-center text-green-600">
              <span className="material-icons-round text-2xl">security</span>
            </div>
            <div>
              <p className="text-sm font-bold">Background Checked</p>
              <p className="text-[11px] font-bold text-slate-400 uppercase tracking-tight">Identity and criminal record verified</p>
            </div>
          </div>
          <div className="flex items-center space-x-5 bg-white/50 dark:bg-slate-900/50 p-5 rounded-2xl border-2 border-dashed border-slate-100 dark:border-slate-800">
            <div className="w-12 h-12 bg-blue-50 dark:bg-blue-900/20 rounded-2xl flex items-center justify-center text-primary">
              <span className="material-icons-round text-2xl">history_edu</span>
            </div>
            <div>
              <p className="text-sm font-bold">Fully Insured</p>
              <p className="text-[11px] font-bold text-slate-400 uppercase tracking-tight">Service guaranteed by Justlife insurance</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="fixed bottom-[88px] w-full max-w-[450px] bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-t border-slate-100 dark:border-slate-800 p-6 z-40 shadow-[0_-15px_30px_rgba(0,0,0,0.05)]">
        <div className="flex items-center justify-between gap-6">
          <div className="flex-shrink-0">
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Starting from</p>
            <p className="text-2xl font-bold text-primary tracking-tight">$35<span className="text-sm font-bold text-slate-300 ml-1">/hr</span></p>
          </div>
          <button
            onClick={() => navigate('/service/1')}
            className="flex-1 bg-primary hover:bg-primary/90 text-white font-bold py-5 rounded-2xl shadow-xl shadow-primary/30 active:scale-95 transition-all flex items-center justify-center space-x-2"
          >
            <span className="text-sm uppercase tracking-[0.2em]">Select this Staff</span>
            <span className="material-icons-round text-lg">arrow_forward</span>
          </button>
        </div>
      </footer>
    </div>
  );
};

export default StaffProfileScreen;
