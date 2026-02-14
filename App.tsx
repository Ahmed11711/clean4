
import React, { createContext, useContext, useState, ReactNode } from 'react';
import { HashRouter, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import SplashScreen from './screens/SplashScreen';
import LoginScreen from './screens/LoginScreen';
import RegisterScreen from './screens/RegisterScreen';
import ForgotPasswordScreen from './screens/ForgotPasswordScreen';
import HomeScreen from './screens/HomeScreen';
import WalletScreen from './screens/WalletScreen';
import TransactionsScreen from './screens/TransactionsScreen';
import OrdersScreen from './screens/OrdersScreen';
import ProfileScreen from './screens/ProfileScreen';
import TrackOrderScreen from './screens/TrackOrderScreen';
import CompanyDetailScreen from './screens/CompanyDetailScreen';
import ServiceSelectionScreen from './screens/ServiceSelectionScreen';
import CheckoutScreen from './screens/CheckoutScreen';
import StaffProfileScreen from './screens/StaffProfileScreen';
import AddMoneyScreen from './screens/AddMoneyScreen';
import CategoryCompaniesScreen from './screens/CategoryCompaniesScreen';
import CardPaymentScreen from './screens/CardPaymentScreen';
import OffersScreen from './screens/OffersScreen';
import OrderDetailScreen from './screens/OrderDetailScreen';
import EditProfileScreen from './screens/EditProfileScreen';

// Auth Context
interface AuthContextType {
  isAuthenticated: boolean;
  login: () => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};

const BottomNav = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { label: 'Home', icon: 'home', path: '/home' },
    { label: 'Orders', icon: 'receipt_long', path: '/orders' },
    { label: 'Wallet', icon: 'account_balance_wallet', path: '/wallet', hasDot: true },
    { label: 'Profile', icon: 'person_outline', path: '/profile' },
  ];

  // Hide bottom nav on entry, auth and checkout screens
  const hiddenRoutes = ['/', '/login', '/register', '/forgot-password', '/card-payment', '/edit-profile'];
  const shouldHide = hiddenRoutes.includes(location.pathname);
  
  if (shouldHide) return null;

  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[450px] bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border-t border-slate-100 dark:border-slate-800 px-6 py-3 pb-8 z-[60]">
      <div className="flex justify-between items-center">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`flex flex-col items-center group transition-colors ${isActive ? 'text-primary' : 'text-slate-400'}`}
            >
              <div className="relative">
                <span className="material-icons-round">{item.icon}</span>
                {item.hasDot && isActive && (
                  <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-slate-900"></span>
                )}
              </div>
              <span className={`text-[10px] mt-1 ${isActive ? 'font-bold' : 'font-medium'}`}>{item.label}</span>
            </button>
          );
        })}
      </div>
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-slate-200 dark:bg-slate-800 rounded-full opacity-50"></div>
    </nav>
  );
};

const AppContent: React.FC = () => {
  return (
    <div className="min-h-screen relative flex flex-col">
      <Routes>
        <Route path="/" element={<SplashScreen />} />
        <Route path="/login" element={<LoginScreen />} />
        <Route path="/register" element={<RegisterScreen />} />
        <Route path="/forgot-password" element={<ForgotPasswordScreen />} />
        <Route path="/home" element={<HomeScreen />} />
        <Route path="/category/:name" element={<CategoryCompaniesScreen />} />
        <Route path="/orders" element={<OrdersScreen />} />
        <Route path="/wallet" element={<WalletScreen />} />
        <Route path="/transactions" element={<TransactionsScreen />} />
        <Route path="/profile" element={<ProfileScreen />} />
        <Route path="/edit-profile" element={<EditProfileScreen />} />
        <Route path="/track/:id" element={<TrackOrderScreen />} />
        <Route path="/order-detail/:id" element={<OrderDetailScreen />} />
        <Route path="/company/:id" element={<CompanyDetailScreen />} />
        <Route path="/service/:id" element={<ServiceSelectionScreen />} />
        <Route path="/checkout" element={<CheckoutScreen />} />
        <Route path="/card-payment" element={<CardPaymentScreen />} />
        <Route path="/staff/:id" element={<StaffProfileScreen />} />
        <Route path="/add-money" element={<AddMoneyScreen />} />
        <Route path="/offers" element={<OffersScreen />} />
      </Routes>
      <BottomNav />
    </div>
  );
};

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(true);

  const login = () => setIsAuthenticated(true);
  const logout = () => setIsAuthenticated(false);

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
      <HashRouter>
        <AppContent />
      </HashRouter>
    </AuthContext.Provider>
  );
};

export default App;
