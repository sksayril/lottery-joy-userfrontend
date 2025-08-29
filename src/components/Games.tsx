import React, { useState } from 'react';
import { Ticket, Palette, Dice1, ArrowLeft, RefreshCw, Clock, Users, Star, Sparkles, Trophy } from 'lucide-react';

interface User {
  name: string;
  email: string;
  balance: number;
  level: string;
}

interface GamesProps {
  user: User;
  setUser: React.Dispatch<React.SetStateAction<User>>;
}

const Games: React.FC<GamesProps> = ({ user, setUser }) => {
  const [activeGame, setActiveGame] = useState<string | null>(null);
  const [selectedNumbers, setSelectedNumbers] = useState<number[]>([]);
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [selectedBet, setSelectedBet] = useState<'big' | 'small' | ''>('');
  const [betAmount, setBetAmount] = useState<number>(10);

  const games = [
    {
      id: 'lottery',
      icon: Ticket,
      name: 'Lottery',
      description: 'Pick 6 numbers from 1-49',
      nextDraw: '15:30',
      prize: '$50,000',
      color: 'from-blue-500 to-blue-600'
    },
    {
      id: 'color-prediction',
      icon: Palette,
      name: 'Color Prediction',
      description: 'Predict the winning color',
      nextDraw: '12:15',
      prize: '$25,000',
      color: 'from-purple-500 to-purple-600'
    },
    {
      id: 'big-small',
      icon: Dice1,
      name: 'Big & Small',
      description: 'Bet on big (6-10) or small (1-5)',
      nextDraw: '11:45',
      prize: '$15,000',
      color: 'from-orange-500 to-orange-600'
    }
  ];

  const handleNumberSelect = (number: number) => {
    if (selectedNumbers.includes(number)) {
      setSelectedNumbers(selectedNumbers.filter(n => n !== number));
    } else if (selectedNumbers.length < 6) {
      setSelectedNumbers([...selectedNumbers, number]);
    }
  };

  const handlePlaceBet = () => {
    if (betAmount > user.balance) {
      alert('Insufficient balance!');
      return;
    }

    const newBalance = user.balance - betAmount;
    setUser(prev => ({ ...prev, balance: newBalance }));
    
    // Simulate game result (for demo)
    setTimeout(() => {
      const isWin = Math.random() > 0.6; // 40% win chance
      if (isWin) {
        const winAmount = betAmount * (Math.random() * 3 + 1); // 1x to 4x multiplier
        setUser(prev => ({ ...prev, balance: prev.balance + winAmount }));
        alert(`Congratulations! You won $${winAmount.toFixed(2)}!`);
      } else {
        alert('Better luck next time!');
      }
      setActiveGame(null);
      setSelectedNumbers([]);
      setSelectedColor('');
      setSelectedBet('');
    }, 2000);
  };

  const renderLotteryGame = () => (
    <div className="bg-white rounded-3xl shadow-xl border border-blue-50 p-8">
      <div className="flex items-center mb-6">
        <button
          onClick={() => setActiveGame(null)}
          className="mr-4 p-3 hover:bg-gray-100 rounded-xl transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h3 className="text-3xl font-bold text-gray-900 mb-1">Lottery Ticket</h3>
          <p className="text-gray-600">Pick your lucky numbers and win big!</p>
        </div>
      </div>
      
      {/* Lottery Ticket Design */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-8 mb-8 text-white relative overflow-hidden">
        {/* Ticket Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-4 left-4 w-8 h-8 border-2 border-white rounded-full"></div>
          <div className="absolute top-4 right-4 w-8 h-8 border-2 border-white rounded-full"></div>
          <div className="absolute bottom-4 left-4 w-8 h-8 border-2 border-white rounded-full"></div>
          <div className="absolute bottom-4 right-4 w-8 h-8 border-2 border-white rounded-full"></div>
          <Sparkles className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-12 h-12" />
        </div>
        
        {/* Ticket Header */}
        <div className="flex items-center justify-between mb-6 relative z-10">
          <div className="flex items-center">
            <Ticket className="w-8 h-8 mr-3" />
            <div>
              <h4 className="text-2xl font-bold">MEGA LOTTERY</h4>
              <p className="text-blue-200">Ticket #LT-2024-001</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold text-yellow-400">$50,000</div>
            <div className="text-blue-200">Jackpot Prize</div>
          </div>
        </div>
        
        {/* Selected Numbers Display */}
        <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 mb-6 relative z-10">
          <h5 className="text-lg font-bold mb-4 flex items-center">
            <Star className="w-5 h-5 mr-2 text-yellow-400" />
            Your Lucky Numbers ({selectedNumbers.length}/6)
          </h5>
          <div className="grid grid-cols-6 gap-3">
            {Array.from({ length: 6 }, (_, i) => (
              <div
                key={i}
                className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-lg border-2 ${
                  selectedNumbers[i]
                    ? 'bg-yellow-400 text-blue-900 border-yellow-300'
                    : 'bg-white/20 border-white/30 text-white'
                }`}
              >
                {selectedNumbers[i] || '?'}
              </div>
            ))}
          </div>
        </div>
        
        {/* Ticket Footer */}
        <div className="flex items-center justify-between text-sm text-blue-200 relative z-10">
          <div>Draw Date: Today 8:00 PM</div>
          <div>Good Luck!</div>
        </div>
      </div>
      
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <h5 className="text-xl font-bold text-gray-900">Select 6 numbers from 1 to 49</h5>
          <button
            onClick={() => setSelectedNumbers([])}
            className="text-blue-600 hover:text-blue-700 font-semibold"
          >
            Clear All
          </button>
        </div>
        <div className="grid grid-cols-7 gap-3">
          {Array.from({ length: 49 }, (_, i) => i + 1).map(number => (
            <button
              key={number}
              onClick={() => handleNumberSelect(number)}
              className={`w-12 h-12 rounded-xl font-bold text-lg transition-all duration-200 ${
                selectedNumbers.includes(number)
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg transform scale-110 ring-4 ring-blue-200'
                  : 'bg-gray-100 hover:bg-blue-100 text-gray-700 hover:scale-105'
              }`}
            >
              {number}
            </button>
          ))}
        </div>
      </div>
      
      <div className="mb-8">
        <label className="block text-sm font-medium text-gray-700 mb-2">Bet Amount</label>
        <input
          type="number"
          value={betAmount}
          onChange={(e) => setBetAmount(Number(e.target.value))}
          min="1"
          max={user.balance}
          className="w-full px-6 py-4 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
        />
      </div>
      
      <button
        onClick={handlePlaceBet}
        disabled={selectedNumbers.length !== 6}
        className="w-full bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-5 rounded-2xl font-bold text-lg hover:from-blue-700 hover:to-indigo-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-xl flex items-center justify-center"
      >
        <Trophy className="w-6 h-6 mr-3" />
        Buy Lottery Ticket - ${betAmount}
      </button>
    </div>
  );

  const renderColorPredictionGame = () => (
    <div className="bg-white rounded-2xl shadow-sm border border-blue-50 p-6">
      <div className="flex items-center mb-6">
        <button
          onClick={() => setActiveGame(null)}
          className="mr-4 p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h3 className="text-2xl font-bold text-gray-900">Color Prediction</h3>
      </div>
      
      <div className="mb-6">
        <p className="text-gray-600 mb-4">Choose your color:</p>
        <div className="grid grid-cols-3 gap-4">
          {[
            { color: 'red', bg: 'bg-red-500', label: 'Red' },
            { color: 'green', bg: 'bg-green-500', label: 'Green' },
            { color: 'blue', bg: 'bg-blue-500', label: 'Blue' }
          ].map(item => (
            <button
              key={item.color}
              onClick={() => setSelectedColor(item.color)}
              className={`${item.bg} text-white py-6 rounded-xl font-semibold text-lg transition-all transform hover:scale-105 ${
                selectedColor === item.color ? 'ring-4 ring-offset-2 ring-gray-300' : ''
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
      
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">Bet Amount</label>
        <input
          type="number"
          value={betAmount}
          onChange={(e) => setBetAmount(Number(e.target.value))}
          min="1"
          max={user.balance}
          className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>
      
      <button
        onClick={handlePlaceBet}
        disabled={!selectedColor}
        className="w-full bg-gradient-to-r from-purple-600 to-purple-700 text-white py-4 rounded-xl font-semibold hover:from-purple-700 hover:to-purple-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
      >
        Place Bet (${betAmount})
      </button>
    </div>
  );

  const renderBigSmallGame = () => (
    <div className="bg-white rounded-2xl shadow-sm border border-blue-50 p-6">
      <div className="flex items-center mb-6">
        <button
          onClick={() => setActiveGame(null)}
          className="mr-4 p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h3 className="text-2xl font-bold text-gray-900">Big & Small</h3>
      </div>
      
      <div className="mb-6">
        <p className="text-gray-600 mb-4">Choose Big (6-10) or Small (1-5):</p>
        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={() => setSelectedBet('small')}
            className={`bg-orange-500 text-white py-8 rounded-xl font-semibold text-xl transition-all transform hover:scale-105 ${
              selectedBet === 'small' ? 'ring-4 ring-offset-2 ring-gray-300' : ''
            }`}
          >
            Small (1-5)
          </button>
          <button
            onClick={() => setSelectedBet('big')}
            className={`bg-red-500 text-white py-8 rounded-xl font-semibold text-xl transition-all transform hover:scale-105 ${
              selectedBet === 'big' ? 'ring-4 ring-offset-2 ring-gray-300' : ''
            }`}
          >
            Big (6-10)
          </button>
        </div>
      </div>
      
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">Bet Amount</label>
        <input
          type="number"
          value={betAmount}
          onChange={(e) => setBetAmount(Number(e.target.value))}
          min="1"
          max={user.balance}
          className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>
      
      <button
        onClick={handlePlaceBet}
        disabled={!selectedBet}
        className="w-full bg-gradient-to-r from-orange-600 to-orange-700 text-white py-4 rounded-xl font-semibold hover:from-orange-700 hover:to-orange-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
      >
        Place Bet (${betAmount})
      </button>
    </div>
  );

  if (activeGame) {
    switch (activeGame) {
      case 'lottery':
        return renderLotteryGame();
      case 'color-prediction':
        return renderColorPredictionGame();
      case 'big-small':
        return renderBigSmallGame();
      default:
        return null;
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Games</h1>
          <p className="text-gray-600">Choose your game and start winning!</p>
        </div>

        {/* Balance Display */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-6 mb-8 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 mb-1">Current Balance</p>
              <p className="text-3xl font-bold">${user.balance.toFixed(2)}</p>
            </div>
            <div className="bg-white/20 rounded-lg p-4">
              <RefreshCw className="w-6 h-6" />
            </div>
          </div>
        </div>

        {/* Games Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {games.map((game) => (
            <div
              key={game.id}
              onClick={() => setActiveGame(game.id)}
              className="bg-white rounded-2xl shadow-sm border border-blue-50 overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer transform hover:scale-105"
            >
              <div className={`h-40 bg-gradient-to-br ${game.color} flex items-center justify-center relative overflow-hidden`}>
                <game.icon className="w-20 h-20 text-white" />
                <div className="absolute top-4 right-4 bg-white/20 rounded-lg px-3 py-1 text-white text-sm font-semibold">
                  <Clock className="w-4 h-4 inline mr-1" />
                  {game.nextDraw}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{game.name}</h3>
                <p className="text-gray-600 mb-4">{game.description}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-sm text-gray-500">
                    <Users className="w-4 h-4 mr-1" />
                    <span>2.1k+ playing</span>
                  </div>
                  <div className="text-lg font-bold text-green-600">{game.prize}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Game Rules */}
        <div className="mt-12 bg-white rounded-2xl shadow-sm border border-blue-50 p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Game Rules</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h4 className="font-semibold text-blue-600 mb-2">Lottery</h4>
              <p className="text-sm text-gray-600">Pick 6 numbers from 1-49. Match all numbers to win the jackpot!</p>
            </div>
            <div>
              <h4 className="font-semibold text-purple-600 mb-2">Color Prediction</h4>
              <p className="text-sm text-gray-600">Choose Red, Green, or Blue. Correct prediction wins 3x your bet!</p>
            </div>
            <div>
              <h4 className="font-semibold text-orange-600 mb-2">Big & Small</h4>
              <p className="text-sm text-gray-600">Bet on Big (6-10) or Small (1-5). Correct guess wins 2x your bet!</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Games;