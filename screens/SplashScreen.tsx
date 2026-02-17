import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const SplashScreen: React.FC = () => {
  const navigate = useNavigate();
  const [fadeIn, setFadeIn] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    // Start fade-in animation
    const fadeTimer = setTimeout(() => setFadeIn(true), 100);

    // Start fade-out & navigate after 5s
    const timer = setTimeout(() => {
      setFadeOut(true);
      setTimeout(() => navigate("/home"), 700); // fade-out duration
    }, 5000);

    return () => {
      clearTimeout(timer);
      clearTimeout(fadeTimer);
    };
  }, [navigate]);

  return (
    <div
      className={`relative w-full h-screen overflow-hidden bg-black transition-opacity duration-700 ${
        fadeOut ? "opacity-0" : "opacity-100"
      }`}
    >
      {/* Video Background with cinematic effect */}
      <video
        className="absolute top-0 left-0 w-full h-full object-cover brightness-50 scale-105 animate-zoomSlow"
        src="/icon/WhatsApp Video 2026-02-16 at 9.36.32 AM.mp4"
        autoPlay
        loop
        muted
      />

      {/* Overlay for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/80"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-6 text-white">
        {/* Logo & App Name */}
        <div
          className={`flex flex-col items-center gap-4 transition-all duration-1000 transform ${
            fadeIn ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-3xl bg-primary/30 flex items-center justify-center shadow-2xl animate-bounceLogo">
            <span className="material-icons-round text-primary text-7xl">
              local_laundry_service
            </span>
          </div>
          <h1 className="text-5xl sm:text-6xl font-bold tracking-tight text-center leading-snug">
            FreshFlow
          </h1>
          <p className="text-white/90 text-lg sm:text-xl font-medium text-center">
            Premium Laundry Service
          </p>

          {/* Badge */}
          <div className="mt-6 p-3 rounded-2xl shadow-xl flex items-center gap-2 bg-gradient-to-r from-green-400 to-blue-500 text-white border border-white/30 animate-badgePulse">
            <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
            <span className="text-[10px] font-bold uppercase tracking-wider">
              Expert Care
            </span>
          </div>
        </div>

        {/* Bottom tagline */}
        <div
          className={`mt-12 flex flex-col items-center gap-2 transition-all duration-1000 transform ${
            fadeIn ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="text-2xl sm:text-3xl font-semibold text-center">
            Freshness delivered.
          </h2>
          <p className="text-white/80 text-sm sm:text-base text-center">
            Professional care for your favorite clothes
          </p>
        </div>
      </div>

      {/* Tailwind Animations */}
      <style>{`
        @keyframes zoomSlow {
          0% { transform: scale(1.05); }
          50% { transform: scale(1.08); }
          100% { transform: scale(1.05); }
        }
        .animate-zoomSlow {
          animation: zoomSlow 10s ease-in-out infinite;
        }

        @keyframes bounceLogo {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-4px); }
        }
        .animate-bounceLogo {
          animation: bounceLogo 2s ease-in-out infinite;
        }

        @keyframes badgePulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        .animate-badgePulse {
          animation: badgePulse 1.5s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default SplashScreen;
