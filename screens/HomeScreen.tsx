import React from "react";
import { useNavigate } from "react-router-dom";

const HomeScreen: React.FC = () => {
  const navigate = useNavigate();

  const categories = [
    { name: "Wash & Fold", image: "/icon/ac.png", color: "bg-blue-500" },
    {
      name: "Dry Clean",
      image: "/icon/babysitter.png",
      color: "bg-purple-500",
    },
    { name: "Ironing", image: "/icon/carwash.png", color: "bg-orange-500" },
    {
      name: "Shoe Care",
      image: "/icon/forniturecleaning.png",
      color: "bg-emerald-500",
    },
    { name: "Curtains", image: "/icon/homeclean.png", color: "bg-amber-500" },
    { name: "Household", image: "/icon/hospitality.png", color: "bg-rose-500" },
    { name: "Express", image: "/icon/landry.png", color: "bg-yellow-500" },
    { name: "Delicates", image: "/icon/landry.png", color: "bg-pink-500" },
    {
      name: "Suit Care",
      image: "/icon/hospitality.png",
      color: "bg-slate-600",
    },
  ];

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen pb-24">
      {/* Header */}
      <header className="bg-white dark:bg-background-dark px-5 pt-12 pb-6 sticky top-0 z-50 shadow-sm border-b border-slate-100 dark:border-slate-800">
        <div className="flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <div className="flex flex-col">
              <span className="text-sm text-slate-500 dark:text-slate-400 font-medium">
                Welcome, Ahmed
              </span>
              <div className="flex items-center gap-1 cursor-pointer mt-0.5">
                <span className="material-icons-round text-primary text-xl">
                  location_on
                </span>
                <span className="font-bold text-lg">Dubai Marina, Home</span>
                <span className="material-icons-round text-slate-400 text-sm">
                  expand_more
                </span>
              </div>
            </div>
            <button className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary relative">
              <span className="material-icons-round">notifications</span>
              <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
            </button>
          </div>

          {/* Search */}
          <div className="relative group">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
              <span className="material-icons-round text-slate-400 group-focus-within:text-primary">
                search
              </span>
            </div>
            <input
              className="w-full h-12 pl-12 pr-4 bg-slate-50 dark:bg-slate-800 border-none rounded-xl shadow-inner focus:ring-2 focus:ring-primary/50 transition-all placeholder:text-slate-400 outline-none"
              placeholder="Search laundry services"
              type="text"
            />
          </div>
        </div>
      </header>

      <main>
        {/* Offers */}
        <section className="mt-6">
          <div className="flex items-center justify-between px-5 mb-4">
            <h2 className="text-xl font-bold">Offers & Discounts</h2>
            <button
              onClick={() => navigate("/offers")}
              className="text-primary text-sm font-semibold"
            >
              See All
            </button>
          </div>

          <div className="flex overflow-x-auto no-scrollbar gap-4 px-5 snap-x snap-mandatory">
            {/* Offer 1 */}
            <div className="min-w-[85%] snap-center relative aspect-[16/9] rounded-xl overflow-hidden shadow-lg">
              <img
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCKbDSORgVfscP4rEEQe8VKfiPSQd3uEjYVqoN9DmIRzDp6AlVmuSmPizJFvfG89rkyeW_lpFcpC0PPhBnULi_c8v6qdKQenaO7p_uTOvnQ3u21FbjgR6ecoQCCSmhoo4dhPN9O2dF-MatTrnbOLryA6R_u7jkJ7MDJP7TFCNKLhITCnCDB2sPo3MmMybLyPDgg3OpbmB4vD_jrujFzgAHXZ1HQo64uS2SQ-6mYmqER2lRsYMTTsK96mZWo0-k1SnGYTZ-sNYb7c1CV"
                alt=""
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-4">
                <span className="bg-primary text-white text-[10px] font-bold uppercase px-2 py-1 rounded w-fit mb-2">
                  Exclusive
                </span>
                <h3 className="text-white font-bold text-lg">
                  50% Off First Wash
                </h3>
                <p className="text-white/80 text-xs">
                  Valid for new customers only
                </p>
              </div>
            </div>

            {/* Offer 2 */}
            <div className="min-w-[85%] snap-center relative aspect-[16/9] rounded-xl overflow-hidden shadow-lg">
              <img
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDVIDhSHVvQ-5a56G2Y8KCmkq9ROE86QKWFYcvGkkgYHZYYGiVW815vI2350srnvYFepprtx8-JLgqtMAGH8fEb585u8mtWoKqDH7QJr_KMm5Hcm-W-rAsKPJrB63isp_8ozD5FOdk62MNb8E3iYeFMaZq4WKPPiOVr3QrIgoeExMcquKTb0qPquN56ioegHj0u8Nl63n8mihz-BBe-hGbGMizg7pY1Fwvf8XVHR8-exjMdF3LQ5EmFy0HF3eJchmIoXti0UtrCUNiJ"
                alt=""
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-4">
                <span className="bg-primary text-white text-[10px] font-bold uppercase px-2 py-1 rounded w-fit mb-2">
                  Bundle deal
                </span>
                <h3 className="text-white font-bold text-lg">
                  Wash & Fold Special
                </h3>
                <p className="text-white/80 text-xs">Only $20 for up to 5kg</p>
              </div>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="mt-8 px-5 pb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold">All Categories</h2>
            <div className="w-8 h-1 bg-slate-200 dark:bg-slate-700 rounded-full"></div>
          </div>

          <div className="grid grid-cols-3 gap-y-8 gap-x-4">
            {categories.map((cat, idx) => (
              <button
                key={idx}
                onClick={() =>
                  navigate(
                    `/category/${cat.name.toLowerCase().replace(/ & /g, "-")}`,
                  )
                }
                className="flex flex-col items-center gap-2 group"
              >
                <div className="w-full aspect-square rounded-2xl overflow-hidden shadow-sm border border-slate-100 dark:border-slate-800 group-hover:scale-105 transition-transform">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200 text-center leading-tight">
                  {cat.name}
                </span>
              </button>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default HomeScreen;
