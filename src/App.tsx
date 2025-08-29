import React, { useState } from 'react';
import { Home, Gamepad2, Wallet, User, ChevronRight, Dice1, Dice6, Palette, Ticket, TrendingUp, TrendingDown } from 'lucide-react';
import LoginForm from './components/LoginForm';
import SignupForm from './components/SignupForm';
import Dashboard from './components/Dashboard';
import Games from './components/Games';
import WalletPage from './components/WalletPage';
import Profile from './components/Profile';

function App() {
  const [currentPage, setCurrentPage] = useState('login');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState({
    name: 'John Doe',
    email: 'john@example.com',
    balance: 2500.00,
    level: 'VIP Gold'
  });

  const handleLogin = () => {
    setIsAuthenticated(true);
    setCurrentPage('dashboard');
  };

  const handleSignup = () => {
    setIsAuthenticated(true);
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentPage('login');
  };

  const renderPage = () => {
    if (!isAuthenticated) {
      switch (currentPage) {
        case 'login':
          return <LoginForm onLogin={handleLogin} onSwitchToSignup={() => setCurrentPage('signup')} />;
        case 'signup':
          return <SignupForm onSignup={handleSignup} onSwitchToLogin={() => setCurrentPage('login')} />;
        default:
          return <LoginForm onLogin={handleLogin} onSwitchToSignup={() => setCurrentPage('signup')} />;
      }
    }

    switch (currentPage) {
      case 'dashboard':
        return <Dashboard user={user} onNavigate={setCurrentPage} />;
      case 'games':
        return <Games user={user} setUser={setUser} />;
      case 'wallet':
        return <WalletPage user={user} setUser={setUser} />;
      case 'profile':
        return <Profile user={user} setUser={setUser} onLogout={handleLogout} />;
      default:
        return <Dashboard user={user} onNavigate={setCurrentPage} />;
    }
  };

  const BottomNavigation = () => {
    const navItems = [
      { id: 'dashboard', icon: Home, label: 'Home' },
      { id: 'games', icon: Gamepad2, label: 'Games' },
      { id: 'wallet', icon: Wallet, label: 'Wallet' },
      { id: 'profile', icon: User, label: 'Profile' }
    ];

    return (
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-blue-100 px-2 py-2">
        <div className="flex justify-around items-center">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setCurrentPage(item.id)}
              className={`flex flex-col items-center p-2 rounded-lg transition-all duration-200 ${
                currentPage === item.id
                  ? 'text-blue-600 bg-blue-50'
                  : 'text-gray-500 hover:text-blue-600'
              }`}
            >
              <item.icon className="w-5 h-5 mb-1" />
              <span className="text-xs font-medium">{item.label}</span>
            </button>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      {renderPage()}
      {isAuthenticated && <BottomNavigation />}
      {isAuthenticated && <div className="md:hidden h-20"></div>}
    </div>
  );
}

export default App;