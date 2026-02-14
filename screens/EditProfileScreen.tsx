
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const EditProfileScreen: React.FC = () => {
  const navigate = useNavigate();
  const [isSaving, setIsSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  
  const [formData, setFormData] = useState({
    name: 'Alexander Thompson',
    email: 'alex.thompson@example.com',
    phone: '555-0123-456'
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    
    // Simulate API Save
    setTimeout(() => {
      setIsSaving(false);
      setShowSuccess(true);
      
      setTimeout(() => {
        navigate('/profile');
      }, 1500);
    }, 2000);
  };

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen pb-32">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white dark:bg-slate-900 px-4 pt-12 pb-4 flex items-center justify-between border-b border-slate-100 dark:border-slate-800 shadow-sm">
        <button onClick={() => navigate(-1)} className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
          <span className="material-icons-round">close</span>
        </button>
        <h1 className="text-lg font-bold">Edit Profile</h1>
        <button 
          onClick={handleSave}
          disabled={isSaving}
          className="text-primary text-sm font-bold uppercase tracking-widest disabled:opacity-50"
        >
          Save
        </button>
      </header>

      {showSuccess && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-6">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>
          <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-10 text-center shadow-2xl relative z-10 animate-in zoom-in-95 duration-300">
            <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center text-white mx-auto mb-6 shadow-lg shadow-green-500/30">
              <span className="material-icons-round text-5xl">check</span>
            </div>
            <h2 className="text-xl font-bold mb-2">Profile Updated!</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">Your changes have been saved successfully.</p>
          </div>
        </div>
      )}

      <main className="p-6">
        <div className="flex flex-col items-center mb-10">
          <div className="relative">
            <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-white dark:border-slate-800 shadow-lg group relative">
              <img
                alt="Profile"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAXR7ToJaEKH2yMXPOL9auJR22i_Ls0qKvkwDfwFbgtft8mqHpXtK4xjeK0mHwtbmyILfKCop5AzD8UtYk0PNzLSohIa1DI9USf5-o-L28gIxqz5jR5Rgyr7kj3ZDlI3e0MHq0SQpv26t9AtVyGPo4CBTktjdXc-7uGnYJIOPFESWZsWndwIXPED097WtZBe7NGuPe5Ijw5g24QPdueetZLvyUDCiWoc6HP0gadz94EVUudrxUAcWm1sQOGKy7t64aHKctEIhoI2wK_"
              />
              <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-100 transition-opacity">
                 <span className="material-icons-round text-white text-3xl">photo_camera</span>
              </div>
            </div>
            <div className="absolute -bottom-1 -right-1 bg-white dark:bg-slate-800 p-1.5 rounded-full shadow-lg border-2 border-slate-50 dark:border-slate-800">
               <span className="material-icons-round text-primary text-sm">edit</span>
            </div>
          </div>
          <p className="mt-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Change Profile Photo</p>
        </div>

        <form onSubmit={handleSave} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] px-1">Full Name</label>
            <div className="relative group">
              <span className="material-icons-round absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-primary transition-colors">person</span>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full pl-12 pr-4 py-4 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl text-sm font-bold focus:ring-2 focus:ring-primary/50 outline-none transition-all shadow-sm"
                placeholder="Enter your name"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] px-1">Email Address</label>
            <div className="relative group">
              <span className="material-icons-round absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-primary transition-colors">alternate_email</span>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full pl-12 pr-4 py-4 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl text-sm font-bold focus:ring-2 focus:ring-primary/50 outline-none transition-all shadow-sm"
                placeholder="Enter your email"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] px-1">Mobile Number</label>
            <div className="flex gap-3">
              <div className="w-24 flex-shrink-0 relative group">
                <span className="material-icons-round absolute right-3 top-1/2 -translate-y-1/2 text-slate-300 text-sm">expand_more</span>
                <select className="w-full pl-4 pr-8 py-4 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl text-sm font-bold appearance-none outline-none shadow-sm">
                  <option>+1</option>
                  <option>+971</option>
                  <option>+44</option>
                </select>
              </div>
              <div className="flex-1 relative group">
                <span className="material-icons-round absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-primary transition-colors">phone_iphone</span>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="w-full pl-12 pr-4 py-4 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl text-sm font-bold focus:ring-2 focus:ring-primary/50 outline-none transition-all shadow-sm"
                  placeholder="555-0123-456"
                />
              </div>
            </div>
          </div>

          <div className="pt-10">
            <button
              type="submit"
              disabled={isSaving}
              className={`w-full bg-primary text-white font-bold py-5 rounded-2xl shadow-xl shadow-primary/30 transition-all active:scale-95 flex items-center justify-center gap-3 ${isSaving ? 'opacity-70' : ''}`}
            >
              {isSaving ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span>Saving Changes...</span>
                </>
              ) : (
                <>
                  <span>Save Changes</span>
                  <span className="material-icons-round text-lg">save</span>
                </>
              )}
            </button>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em] text-center mt-6">
              Your data is secured and private.
            </p>
          </div>
        </form>
      </main>
    </div>
  );
};

export default EditProfileScreen;
