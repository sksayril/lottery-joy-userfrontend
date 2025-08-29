import React from 'react';
import { Wallet, Trophy, TrendingUp, Star, Gamepad2, Ticket, Palette, Dice1, Sparkles, Crown, Gift, Zap } from 'lucide-react';

interface User {
  name: string;
  email: string;
  balance: number;
  level: string;
}

interface DashboardProps {
  user: User;
  onNavigate: (page: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, onNavigate }) => {
  const quickStats = [
    { icon: Wallet, label: 'Balance', value: `$${user.balance.toFixed(2)}`, color: 'bg-gradient-to-r from-green-500 to-green-600', textColor: 'text-green-600' },
    { icon: Trophy, label: 'Wins', value: '47', color: 'bg-gradient-to-r from-yellow-500 to-yellow-600', textColor: 'text-yellow-600' },
    { icon: TrendingUp, label: 'Profit', value: '+$892', color: 'bg-gradient-to-r from-blue-500 to-blue-600', textColor: 'text-blue-600' },
    { icon: Star, label: 'Level', value: user.level, color: 'bg-gradient-to-r from-purple-500 to-purple-600', textColor: 'text-purple-600' }
  ];

  const gameCategories = [
    {
      id: 'lottery',
      icon: Ticket,
      name: 'Lottery',
      description: 'Pick your lucky numbers',
      players: '2.1k+',
      prize: '$50,000',
      color: 'from-blue-500 to-blue-600'
    },
    {
      id: 'color-prediction',
      icon: Palette,
      name: 'Color Prediction',
      description: 'Predict the winning color',
      players: '1.8k+',
      prize: '$25,000',
      color: 'from-purple-500 to-purple-600'
    },
    {
      id: 'big-small',
      icon: Dice1,
      name: 'Big & Small',
      description: 'Bet on big or small numbers',
      players: '3.2k+',
      prize: '$15,000',
      color: 'from-orange-500 to-orange-600'
    }
  ];

  const promotions = [
    {
      title: 'Welcome Bonus',
      description: 'Get 100% bonus on first deposit',
      bonus: '100%',
      color: 'from-pink-500 to-rose-500',
      icon: Gift
    },
    {
      title: 'Daily Jackpot',
      description: 'Win up to $100,000 daily',
      bonus: '$100K',
      color: 'from-yellow-500 to-orange-500',
      icon: Crown
    },
    {
      title: 'Lucky Hour',
      description: '2x rewards every hour',
      bonus: '2X',
      color: 'from-green-500 to-emerald-500',
      icon: Zap
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      {/* Desktop Header */}
      <div className="hidden md:block bg-white shadow-sm border-b border-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Gamepad2 className="w-8 h-8 text-blue-600" />
              </div>
              <div className="ml-3">
                <h1 className="text-xl font-bold text-gray-900">GameHub Pro</h1>
              </div>
            </div>
            <nav className="flex space-x-8">
              <button onClick={() => onNavigate('dashboard')} className="text-blue-600 font-medium">Dashboard</button>
              <button onClick={() => onNavigate('games')} className="text-gray-500 hover:text-blue-600">Games</button>
              <button onClick={() => onNavigate('wallet')} className="text-gray-500 hover:text-blue-600">Wallet</button>
              <button onClick={() => onNavigate('profile')} className="text-gray-500 hover:text-blue-600">Profile</button>
            </nav>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 rounded-3xl p-8 mb-8 text-white relative overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-10 left-10 w-20 h-20 border-2 border-white rounded-full"></div>
            <div className="absolute top-20 right-20 w-16 h-16 border-2 border-white rounded-full"></div>
            <div className="absolute bottom-10 left-1/3 w-12 h-12 border-2 border-white rounded-full"></div>
            <Sparkles className="absolute top-1/2 right-1/4 w-8 h-8 text-white" />
            <Sparkles className="absolute bottom-1/4 left-1/4 w-6 h-6 text-white" />
          </div>
          
          <div className="flex flex-col md:flex-row md:items-center md:justify-between relative z-10">
            <div>
              <div className="flex items-center mb-4">
                <Crown className="w-8 h-8 text-yellow-400 mr-3" />
                <span className="bg-yellow-400 text-blue-900 px-3 py-1 rounded-full text-sm font-bold">VIP MEMBER</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-3 bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
                Welcome back, {user.name}!
              </h2>
              <p className="text-blue-100 text-xl mb-4">Ready to win big today?</p>
              <div className="flex items-center space-x-4">
                <div className="flex items-center bg-white/20 rounded-lg px-3 py-1">
                  <Trophy className="w-4 h-4 mr-2" />
                  <span className="text-sm font-semibold">47 Wins</span>
                </div>
                <div className="flex items-center bg-white/20 rounded-lg px-3 py-1">
                  <Star className="w-4 h-4 mr-2" />
                  <span className="text-sm font-semibold">Level 15</span>
                </div>
              </div>
            </div>
            <div className="mt-4 md:mt-0 flex items-center space-x-4">
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl px-8 py-6 border border-white/30">
                <div className="text-sm text-blue-100 mb-1">Current Balance</div>
                <div className="text-3xl font-bold mb-2">${user.balance.toFixed(2)}</div>
                <button 
                  onClick={() => onNavigate('wallet')}
                  className="bg-white text-blue-700 px-4 py-2 rounded-lg font-semibold hover:bg-blue-50 transition-colors text-sm"
                >
                  Add Funds
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Promotions Banner */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {promotions.map((promo, index) => (
            <div key={index} className={`bg-gradient-to-r ${promo.color} rounded-2xl p-6 text-white relative overflow-hidden cursor-pointer hover:scale-105 transition-transform duration-300`}>
              <div className="absolute top-2 right-2 opacity-20">
                <promo.icon className="w-16 h-16" />
              </div>
              <div className="relative z-10">
                <div className="text-3xl font-bold mb-2">{promo.bonus}</div>
                <h4 className="font-bold text-lg mb-1">{promo.title}</h4>
                <p className="text-sm opacity-90">{promo.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {quickStats.map((stat, index) => (
            <div key={index} className="bg-white rounded-2xl p-6 shadow-lg border border-blue-50 hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500 mb-1">{stat.label}</p>
                  <p className={`text-xl font-bold ${stat.textColor}`}>{stat.value}</p>
                </div>
                <div className={`${stat.color} rounded-xl p-3 shadow-lg`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Featured Games */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-2">Featured Games</h3>
              <p className="text-gray-600">Choose your favorite game and start winning</p>
            </div>
            <button
              onClick={() => onNavigate('games')}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold flex items-center transition-colors shadow-lg"
            >
              View All Games
              <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {gameCategories.map((game) => (
              <div
                key={game.id}
                className="bg-white rounded-3xl shadow-lg border border-blue-50 overflow-hidden hover:shadow-2xl hover:scale-105 transition-all duration-300 cursor-pointer group"
                onClick={() => onNavigate('games')}
              >
                <div className={`h-40 bg-gradient-to-br ${game.color} flex items-center justify-center relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-300"></div>
                  <game.icon className="w-20 h-20 text-white relative z-10 group-hover:scale-110 transition-transform duration-300" />
                  <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm rounded-lg px-3 py-1">
                    <span className="text-white text-sm font-bold">HOT</span>
                  </div>
                </div>
                <div className="p-8">
                  <h4 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">{game.name}</h4>
                  <p className="text-gray-600 mb-6 text-lg">{game.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-sm text-gray-500">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
                      <span className="font-medium">{game.players} playing</span>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-500 mb-1">Prize Pool</div>
                      <div className="text-xl font-bold text-green-600">{game.prize}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-3xl shadow-lg border border-blue-50 p-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold text-gray-900">Recent Activity</h3>
            <button className="text-blue-600 hover:text-blue-700 font-semibold">View All</button>
          </div>
          <div className="space-y-6">
            {[
              { type: 'win', game: 'Color Prediction', amount: '+$50', time: '2 hours ago', color: 'text-green-600', bgColor: 'bg-green-100', icon: TrendingUp },
              { type: 'play', game: 'Lottery', amount: '-$10', time: '4 hours ago', color: 'text-red-600', bgColor: 'bg-red-100', icon: Ticket },
              { type: 'win', game: 'Big & Small', amount: '+$75', time: '1 day ago', color: 'text-green-600', bgColor: 'bg-green-100', icon: TrendingUp }
            ].map((activity, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors">
                <div className="flex items-center">
                  <div className={`w-12 h-12 ${activity.bgColor} rounded-xl flex items-center justify-center mr-4`}>
                    <activity.icon className={`w-6 h-6 ${activity.color}`} />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-lg">{activity.game}</p>
                    <p className="text-gray-500">{activity.time}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className={`font-bold text-xl ${activity.color}`}>{activity.amount}</span>
                  <div className="text-sm text-gray-500">
                    {activity.type === 'win' ? 'Won' : 'Bet'}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;