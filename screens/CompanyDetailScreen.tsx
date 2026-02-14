
import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';

const CompanyDetailScreen: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen relative flex flex-col">
      <div className="relative h-72 w-full overflow-hidden">
        <img
          alt="Laundry facility"
          className="w-full h-full object-cover"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuALojAkrndEG5rOOoEqmK6n4_STPduHXcZLlvPJgUzj3D8L9s-xBjKhx-YBl8XK42pcyluAYwClg_EQ_fPMnrCy9BEcSCcwx1W5_A1HZJUe9xvpU7qvGCvQifroZdL5rtK2jMmevR5GGxkN-_yiP48CIDzwxFetJVNDW56C6a6Lud-vH6tkJgcTnDsUpiZ-3tySHooiA_o0qtl8zBgWVUX4UrTM53IQuUw8oqRumrTINXpngSzQFoBgvooR2neRM03VjJ-IHG481zrt"
        />
        <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-center bg-gradient-to-b from-black/40 to-transparent pt-12">
          <button onClick={() => navigate(-1)} className="w-10 h-10 rounded-full bg-white/90 dark:bg-slate-800/90 flex items-center justify-center text-slate-800 dark:text-white shadow-lg">
            <span className="material-icons-round">arrow_back</span>
          </button>
          <div className="flex gap-2">
            <button className="w-10 h-10 rounded-full bg-white/90 dark:bg-slate-800/90 flex items-center justify-center text-slate-800 dark:text-white shadow-lg">
              <span className="material-icons-round">favorite_border</span>
            </button>
            <button className="w-10 h-10 rounded-full bg-white/90 dark:bg-slate-800/90 flex items-center justify-center text-slate-800 dark:text-white shadow-lg">
              <span className="material-icons-round">share</span>
            </button>
          </div>
        </div>
      </div>

      <div className="flex-grow -mt-6 bg-white dark:bg-slate-900 rounded-t-3xl p-6 relative z-10">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight mb-1">Elite Laundry Services</h1>
            <div className="flex items-center gap-2">
              <div className="flex items-center text-yellow-400">
                <span className="material-icons-round text-sm">star</span>
                <span className="text-slate-900 dark:text-white font-semibold text-sm ml-1">4.9</span>
              </div>
              <span className="text-slate-400 text-sm">•</span>
              <span className="text-slate-500 dark:text-slate-400 text-sm">2.4k Reviews</span>
              <span className="text-slate-400 text-sm">•</span>
              <span className="text-primary font-medium text-sm">Top Rated</span>
            </div>
          </div>
          <div className="bg-primary/10 text-primary px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider">
            Verified
          </div>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-4 no-scrollbar">
          <div className="flex-shrink-0 bg-slate-100 dark:bg-slate-800 px-4 py-2 rounded-xl flex items-center gap-2">
            <span className="material-icons-round text-primary text-lg">shuttle_dispatch</span>
            <span className="text-xs font-bold">Free Pickup</span>
          </div>
          <div className="flex-shrink-0 bg-slate-100 dark:bg-slate-800 px-4 py-2 rounded-xl flex items-center gap-2">
            <span className="material-icons-round text-primary text-lg">timer</span>
            <span className="text-xs font-bold">24h Express</span>
          </div>
          <div className="flex-shrink-0 bg-slate-100 dark:bg-slate-800 px-4 py-2 rounded-xl flex items-center gap-2">
            <span className="material-icons-round text-primary text-lg">eco</span>
            <span className="text-xs font-bold">Eco-friendly</span>
          </div>
        </div>

        <div className="mt-4">
          <h2 className="text-lg font-bold mb-2">About Our Expertise</h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
            With over 15 years of experience, Elite Laundry provides premium care for your finest garments. We specialize in Italian dry cleaning techniques and use non-toxic, hypoallergenic detergents.
            <button className="text-primary font-semibold ml-1">Read more</button>
          </p>
        </div>

        <div className="mt-8 mb-40">
          <div className="flex justify-between items-end mb-4">
            <h2 className="text-lg font-bold">Select Your Specialist</h2>
            <span className="text-primary text-sm font-medium">View All</span>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { id: 1, name: 'Elena Roberts', role: 'Delicates Expert', rating: 4.9, img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBz7R13fxImKaLMaviUscW1y0mlBU4SubO7kScQviycQPHEGXIkhJ4i0Z9Q8q49K6gOr-W54zDPOAqSY-vYHNCNohYZT9Y6U0qqLG37RT4JSV2fO2hk4pJ0ekGgClr80jRa8jy14xdoaHDcCvHAAe6lDI7VRlQGajciuR-rOlHWAVytZvlLjA2ps6UcSOkSfUfgXjOGE5t7eD18a_H4BHefu30ijC7HxDOGpU--MVFfsFjnOypptKZArtCl4oOKBApcNrQS7WBzL-mZ', selected: true },
              { id: 2, name: 'Marcus Chen', role: 'Stain Specialist', rating: 4.8, img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuArU8tLtqvRCKKf6KTaLRpWAMvRgszFGcyKZRelpiwmF1jmGa0IBTmLKxnrcsIMARSP2QeNsVb0qZ0PmIN7LKqhNVmwPi2FWrBLuK6hEmPrJybY5LYfM3s1tvQEH4vutFe9fVDmR6WIfd4Uzzcv9kL47g3m67XId-oY0MHtVMfOP3KAX6oY_OJU0t7iKsDySgv2JiyjeMkGKSXSX3JxQNyctekX9blHPHSeLHJQjyt9h5jSyDEGRcbtFu4EP4O_E18xXPfFh4Sj-g-W' }
            ].map((staff) => (
              <div
                key={staff.id}
                onClick={() => navigate(`/staff/${staff.id}`)}
                className={`relative rounded-2xl p-4 flex flex-col items-center text-center cursor-pointer border-2 transition-all ${staff.selected ? 'border-primary bg-primary/5' : 'border-slate-100 dark:border-slate-800'}`}
              >
                {staff.selected && (
                  <div className="absolute top-2 right-2">
                    <span className="material-icons-round text-primary text-lg">check_circle</span>
                  </div>
                )}
                <div className={`w-16 h-16 rounded-full overflow-hidden mb-3 ${staff.selected ? 'border-2 border-primary' : ''}`}>
                  <img alt="" className="w-full h-full object-cover" src={staff.img} />
                </div>
                <h3 className="font-bold text-sm">{staff.name}</h3>
                <p className="text-slate-500 dark:text-slate-400 text-xs mb-2">{staff.role}</p>
                <div className="bg-white dark:bg-slate-800 px-2 py-0.5 rounded-lg flex items-center gap-1 shadow-sm">
                  <span className="material-icons-round text-yellow-400 text-[10px]">star</span>
                  <span className="text-[10px] font-bold">{staff.rating}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="fixed bottom-0 w-full max-w-[450px] p-4 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-t border-slate-100 dark:border-slate-800 z-50">
        <div className="flex items-center justify-between gap-4">
          <div className="flex flex-col">
            <span className="text-[10px] text-slate-500 font-bold uppercase">Starting from</span>
            <span className="text-xl font-bold">$24.00</span>
          </div>
          <button
            onClick={() => navigate(`/service/${id}`)}
            className="flex-grow bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/30 transition-all flex items-center justify-center gap-2"
          >
            Book This Service
            <span className="material-icons-round">arrow_forward</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default CompanyDetailScreen;
