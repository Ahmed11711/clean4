
import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';

const CategoryCompaniesScreen: React.FC = () => {
  const navigate = useNavigate();
  const { name } = useParams();

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen pb-24">
      {/* Section 1: Welcome, Location, Search (Identical to Home) */}
      <header className="bg-white dark:bg-background-dark px-5 pt-12 pb-6 sticky top-0 z-50 shadow-sm border-b border-slate-100 dark:border-slate-800">
        <div className="flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <button onClick={() => navigate('/home')} className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300">
                <span className="material-icons-round">arrow_back</span>
              </button>
              <div className="flex flex-col">
                <span className="text-sm text-slate-500 dark:text-slate-400 font-medium capitalize">{name?.replace(/-/g, ' ')} Services</span>
                <div className="flex items-center gap-1 group cursor-pointer mt-0.5">
                  <span className="material-icons-round text-primary text-xl">location_on</span>
                  <span className="font-bold text-lg">Dubai Marina, Home</span>
                  <span className="material-icons-round text-slate-400 text-sm">expand_more</span>
                </div>
              </div>
            </div>
            <button className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary relative">
              <span className="material-icons-round">notifications</span>
              <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
            </button>
          </div>
          
          <div className="relative group">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
              <span className="material-icons-round text-slate-400 group-focus-within:text-primary">search</span>
            </div>
            <input
              className="w-full h-12 pl-12 pr-4 bg-slate-50 dark:bg-slate-800 border-none rounded-xl shadow-inner focus:ring-2 focus:ring-primary/50 transition-all placeholder:text-slate-400 outline-none"
              placeholder={`Search ${name?.replace(/-/g, ' ')} specialists`}
              type="text"
            />
          </div>
        </div>
      </header>

      <main>
        {/* Section 2: Offers & Discounts (Identical to Home) */}
        <section className="mt-6">
          <div className="flex items-center justify-between px-5 mb-4">
            <h2 className="text-xl font-bold">Special Offers</h2>
            <button className="text-primary text-sm font-semibold">See All</button>
          </div>
          <div className="flex overflow-x-auto no-scrollbar gap-4 px-5 snap-x snap-mandatory">
            <div className="min-w-[85%] snap-center relative aspect-[16/9] rounded-xl overflow-hidden shadow-lg bg-primary/10">
              <img
                alt=""
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCKbDSORgVfscP4rEEQe8VKfiPSQd3uEjYVqoN9DmIRzDp6AlVmuSmPizJFvfG89rkyeW_lpFcpC0PPhBnULi_c8v6qdKQenaO7p_uTOvnQ3u21FbjgR6ecoQCCSmhoo4dhPN9O2dF-MatTrnbOLryA6R_u7jkJ7MDJP7TFCNKLhITCnCDB2sPo3MmMybLyPDgg3OpbmB4vD_jrujFzgAHXZ1HQo64uS2SQ-6mYmqER2lRsYMTTsK96mZWo0-k1SnGYTZ-sNYb7c1CV"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-4">
                <span className="bg-primary text-white text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded w-fit mb-2">Exclusive</span>
                <h3 className="text-white font-bold text-lg leading-tight">50% Off First Wash</h3>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: All Company (List) */}
        <section className="mt-8 px-5">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-xl font-bold">Laundry Companies</h2>
            <button className="w-10 h-10 flex items-center justify-center rounded-xl bg-white dark:bg-slate-800 text-slate-600 border border-slate-100 dark:border-slate-800 shadow-sm">
              <span className="material-icons-round text-lg">tune</span>
            </button>
          </div>
          <div className="flex flex-col gap-4">
            {[
              {
                id: 1,
                name: 'CleanCloud Laundry',
                rating: 4.8,
                tags: 'Dry Clean • Wash & Fold • Steam Iron',
                next: '2h 45m',
                img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBpbNJlzFFlLZAsVRimfG6WFeKRywJnSXWc1DvQpAYEtzdfwHzL2XJ0Dw_xIDlScLvqfWEuOqWb62-KsbumzNDMzwDRBOn4HU6BsuOX_XgXVa1WzgRz79v6NfElpO2_vAvu5raQi6WvCAF42X2yk-sA4owTAkIy92tkzR_aVn_QdKtBoPpEsJp78fNWuNkCRqvcFkimE9-Av8tIcyOeuoMLgagPoyGLm2lGDLkf2FFXUx59kHLwqckqFulp_C1v_cm4CHBvQHSkB6da',
                from: '$15.00',
                delivery: 'Free Delivery'
              },
              {
                id: 2,
                name: 'Premium Wash Hub',
                rating: 4.5,
                tags: 'Luxury Care • Shoe Cleaning',
                next: '1h 20m',
                img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCe9YJ84jnIUpYns2mGoJiDlSb_Kn0_UenMTMqBJ6DsUfwIVobkl_KMqxGX6pIYCKyQLHT38omczKU2Aow4jNl26ajiXa8x7ee4iOsqXFhT_9F-XqgtJjRfc7vL_XY_Pmi3Uij35RsNJlN6q6v_8MrIlHWKkG5tOiio0Dnd9u0ZtNyy9oFDOn0Ilj5xC9zHKxQo8WX7fEHqrRajWk1q6oxfFXt8IA1OxSFJBUxO_FVWMfn4ssvRZdFK_DCn9nf9ZgQ57HD9sE4Ss_F_',
                from: '$22.00',
                delivery: 'Express Opt'
              },
              {
                id: 3,
                name: 'Marina Laundry Pro',
                rating: 4.9,
                tags: 'Eco-Wash • Premium Ironing',
                next: '45m',
                img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuALojAkrndEG5rOOoEqmK6n4_STPduHXcZLlvPJgUzj3D8L9s-xBjKhx-YBl8XK42pcyluAYwClg_EQ_fPMnrCy9BEcSCcwx1W5_A1HZJUe9xvpU7qvGCvQifroZdL5rtK2jMmevR5GGxkN-_yiP48CIDzwxFetJVNDW56C6a6Lud-vH6tkJgcTnDsUpiZ-3tySHooiA_o0qtl8zBgWVUX4UrTM53IQuUw8oqRumrTINXpngSzQFoBgvooR2neRM03VjJ-IHG481zrt',
                from: '$18.00',
                delivery: 'Free Pickup'
              }
            ].map((company) => (
              <div
                key={company.id}
                onClick={() => navigate(`/company/${company.id}`)}
                className="bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-sm border border-slate-100 dark:border-slate-800 flex items-center p-3 gap-4 cursor-pointer transition-transform active:scale-[0.98]"
              >
                <div className="w-24 h-24 flex-shrink-0 rounded-xl overflow-hidden relative">
                  <img alt="" className="w-full h-full object-cover" src={company.img} />
                </div>
                <div className="flex-grow flex flex-col">
                  <div className="flex justify-between items-start">
                    <h3 className="font-bold text-base line-clamp-1">{company.name}</h3>
                    <div className="flex items-center text-amber-500 bg-amber-50 dark:bg-amber-950/30 px-1.5 py-0.5 rounded ml-2">
                      <span className="material-icons-round text-sm">star</span>
                      <span className="text-xs font-bold ml-1">{company.rating}</span>
                    </div>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-1">{company.tags}</p>
                  <div className="flex items-center gap-3 mt-3">
                    <div className="flex items-center text-slate-400 gap-1">
                      <span className="material-icons-round text-xs">schedule</span>
                      <span className="text-[10px] font-medium uppercase tracking-tight">Next: {company.next}</span>
                    </div>
                    <div className="flex items-center text-primary gap-1">
                      <span className="material-icons-round text-xs">local_shipping</span>
                      <span className="text-[10px] font-bold uppercase tracking-tight">{company.delivery}</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-end mt-2">
                    <span className="text-primary font-bold text-sm">From {company.from}</span>
                    <button className="bg-primary text-white text-[10px] font-bold px-3 py-1.5 rounded-full shadow-md shadow-primary/30">Book Now</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default CategoryCompaniesScreen;
