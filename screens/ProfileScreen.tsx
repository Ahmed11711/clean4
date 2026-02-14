
import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../App';

const ProfileScreen: React.FC = () => {
  const navigate = useNavigate();
  const { logout, isAuthenticated } = useAuth();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login?redirect=/profile');
    }
  }, [isAuthenticated, navigate]);

  const handleLogout = () => {
    const confirmed = window.confirm('Are you sure you want to log out?');
    if (confirmed) {
      logout();
      navigate('/login');
    }
  };

  const menuItems = [
    { label: 'Edit Profile', icon: 'edit_note', color: 'text-primary', action: () => navigate('/edit-profile') },
    { label: 'My Orders', icon: 'receipt_long', color: 'text-slate-400', action: () => navigate('/orders') },
    { label: 'Notifications', icon: 'notifications_none', color: 'text-slate-400', action: () => {} },
    { label: 'Security', icon: 'security', color: 'text-slate-400', action: () => {} },
    { label: 'Log Out', icon: 'logout', color: 'text-red-500', action: handleLogout }
  ];

  if (!isAuthenticated) return null;

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen pb-32">
      <header className="sticky top-0 z-40 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md px-4 pt-12 pb-4 flex items-center border-b border-slate-100 dark:border-slate-800">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-slate-600 dark:text-slate-400">
          <span className="material-icons-round text-2xl">arrow_back_ios_new</span>
        </button>
        <h1 className="flex-1 text-center text-lg font-bold pr-8">My Account</h1>
      </header>

      <main className="overflow-y-auto">
        {/* Profile Card */}
        <div className="flex flex-col items-center py-10 bg-white dark:bg-slate-900 border-b border-slate-50 dark:border-slate-800 shadow-sm">
          <div className="relative">
            <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white dark:border-slate-800 shadow-xl ring-8 ring-primary/5">
              <img
                alt="Profile"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAXR7ToJaEKH2yMXPOL9auJR22i_Ls0qKvkwDfwFbgtft8mqHpXtK4xjeK0mHwtbmyILfKCop5AzD8UtYk0PNzLSohIa1DI9USf5-o-L28gIxqz5jR5Rgyr7kj3ZDlI3e0MHq0SQpv26t9AtVyGPo4CBTktjdXc-7uGnYJIOPFESWZsWndwIXPED097WtZBe7NGuPe5Ijw5g24QPdueetZLvyUDCiWoc6HP0gadz94EVUudrxUAcWm1sQOGKy7t64aHKctEIhoI2wK_"
              />
            </div>
            <button 
              onClick={() => navigate('/edit-profile')}
              className="absolute bottom-1 right-1 bg-primary text-white p-2.5 rounded-full shadow-lg border-4 border-white dark:border-slate-800 active:scale-95 transition-transform"
            >
              <span className="material-icons-round text-sm">photo_camera</span>
            </button>
          </div>
          <h2 className="mt-4 font-bold text-xl">Alexander Thompson</h2>
          <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">Platinum Member since 2023</p>
        </div>

        {/* Info Section */}
        <div className="px-6 py-8 space-y-6">
          <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] px-1">Personal Details</h3>
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-sm border border-slate-100 dark:border-slate-800 space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-slate-50 dark:bg-slate-800 rounded-xl flex items-center justify-center text-slate-400">
                <span className="material-icons-round">person</span>
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Full Name</p>
                <p className="text-sm font-bold">Alexander Thompson</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-slate-50 dark:bg-slate-800 rounded-xl flex items-center justify-center text-slate-400">
                <span className="material-icons-round">alternate_email</span>
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Email Address</p>
                <p className="text-sm font-bold">alex.thompson@example.com</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-slate-50 dark:bg-slate-800 rounded-xl flex items-center justify-center text-slate-400">
                <span className="material-icons-round">phone_iphone</span>
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Mobile Number</p>
                <p className="text-sm font-bold">+1 555-0123-456</p>
              </div>
            </div>
          </div>
        </div>

        {/* Saved Addresses Summary */}
        <div className="px-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] px-1">Saved Addresses</h2>
            <button className="text-primary text-[10px] font-bold uppercase tracking-wider">Manage</button>
          </div>
          <div className="space-y-3">
            {[
              { label: 'Home', address: '123 Sunset Blvd, Apartment 4B', icon: 'home' },
            ].map((addr, i) => (
              <div key={i} className="flex items-center p-4 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl shadow-sm">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                  <span className="material-icons-round text-xl">{addr.icon}</span>
                </div>
                <div className="ml-4 flex-1">
                  <h3 className="font-bold text-sm">{addr.label}</h3>
                  <p className="text-[11px] text-slate-400 truncate max-w-[200px]">{addr.address}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Menu Items */}
        <div className="mt-10 px-6 space-y-2 pb-12">
           <h2 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] px-1 mb-4">Account Settings</h2>
          {menuItems.map((item, i) => (
            <div 
              key={i} 
              onClick={item.action}
              className="flex items-center justify-between py-4 bg-white dark:bg-slate-900 cursor-pointer active:scale-[0.98] transition-all rounded-2xl px-5 border border-slate-50 dark:border-slate-800 shadow-sm mb-2"
            >
              <div className={`flex items-center ${item.color}`}>
                <span className="material-icons-round mr-4 text-2xl">{item.icon}</span>
                <span className="text-sm font-bold tracking-tight">{item.label}</span>
              </div>
              {item.label !== 'Log Out' && <span className="material-icons-round text-slate-300 text-xl">chevron_right</span>}
            </div>
          ))}
        </div>
      </main>

      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[450px] p-6 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-100 dark:border-slate-800 z-50">
        <button 
          onClick={() => navigate('/edit-profile')}
          className="w-full bg-primary text-white font-bold py-5 rounded-2xl shadow-xl shadow-primary/30 active:scale-95 transition-all text-sm uppercase tracking-widest"
        >
          Update Profile Details
        </button>
      </div>
    </div>
  );
};

export default ProfileScreen;
