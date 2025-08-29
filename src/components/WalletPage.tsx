import React, { useState } from 'react';
import { CreditCard, Plus, Minus, TrendingUp, TrendingDown, Calendar, Filter } from 'lucide-react';

interface User {
  name: string;
  email: string;
  balance: number;
  level: string;
}

interface WalletPageProps {
  user: User;
  setUser: React.Dispatch<React.SetStateAction<User>>;
}

const WalletPage: React.FC<WalletPageProps> = ({ user, setUser }) => {
  const [amount, setAmount] = useState<string>('');
  const [activeAction, setActiveAction] = useState<'deposit' | 'withdraw' | null>(null);
  const [selectedFilter, setSelectedFilter] = useState('all');

  const transactions = [
    { id: 1, type: 'win', description: 'Color Prediction Win', amount: 150.00, date: '2024-01-15', status: 'completed' },
    { id: 2, type: 'deposit', description: 'Account Deposit', amount: 500.00, date: '2024-01-14', status: 'completed' },
    { id: 3, type: 'bet', description: 'Lottery Bet', amount: -25.00, date: '2024-01-14', status: 'completed' },
    { id: 4, type: 'win', description: 'Big & Small Win', amount: 75.00, date: '2024-01-13', status: 'completed' },
    { id: 5, type: 'withdraw', description: 'Withdrawal', amount: -200.00, date: '2024-01-12', status: 'completed' },
    { id: 6, type: 'bet', description: 'Color Prediction Bet', amount: -50.00, date: '2024-01-12', status: 'completed' }
  ];

  const handleDeposit = () => {
    const depositAmount = parseFloat(amount);
    if (depositAmount > 0) {
      setUser(prev => ({ ...prev, balance: prev.balance + depositAmount }));
      setAmount('');
      setActiveAction(null);
      alert(`Successfully deposited $${depositAmount.toFixed(2)}`);
    }
  };

  const handleWithdraw = () => {
    const withdrawAmount = parseFloat(amount);
    if (withdrawAmount > 0 && withdrawAmount <= user.balance) {
      setUser(prev => ({ ...prev, balance: prev.balance - withdrawAmount }));
      setAmount('');
      setActiveAction(null);
      alert(`Successfully withdrew $${withdrawAmount.toFixed(2)}`);
    } else {
      alert('Invalid withdrawal amount');
    }
  };

  const filteredTransactions = transactions.filter(transaction => {
    if (selectedFilter === 'all') return true;
    return transaction.type === selectedFilter;
  });

  const totalWins = transactions.filter(t => t.type === 'win').reduce((sum, t) => sum + t.amount, 0);
  const totalDeposits = transactions.filter(t => t.type === 'deposit').reduce((sum, t) => sum + t.amount, 0);
  const totalWithdraws = Math.abs(transactions.filter(t => t.type === 'withdraw').reduce((sum, t) => sum + t.amount, 0));

  if (activeAction) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white p-4 md:p-8">
        <div className="max-w-md mx-auto">
          <div className="bg-white rounded-2xl shadow-sm border border-blue-50 p-6">
            <div className="text-center mb-6">
              <div className={`w-16 h-16 ${activeAction === 'deposit' ? 'bg-green-100' : 'bg-red-100'} rounded-full flex items-center justify-center mx-auto mb-4`}>
                {activeAction === 'deposit' ? 
                  <Plus className={`w-8 h-8 ${activeAction === 'deposit' ? 'text-green-600' : 'text-red-600'}`} /> :
                  <Minus className={`w-8 h-8 ${activeAction === 'deposit' ? 'text-green-600' : 'text-red-600'}`} />
                }
              </div>
              <h2 className="text-2xl font-bold text-gray-900">
                {activeAction === 'deposit' ? 'Deposit Money' : 'Withdraw Money'}
              </h2>
              <p className="text-gray-600 mt-2">
                Current Balance: <span className="font-semibold">${user.balance.toFixed(2)}</span>
              </p>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">Amount</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 text-lg">$</span>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full pl-8 pr-4 py-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
                  placeholder="0.00"
                  min="1"
                  max={activeAction === 'withdraw' ? user.balance : undefined}
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 mb-6">
              {[50, 100, 500].map(preset => (
                <button
                  key={preset}
                  onClick={() => setAmount(preset.toString())}
                  className="py-2 px-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-colors text-sm font-medium"
                >
                  ${preset}
                </button>
              ))}
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setActiveAction(null)}
                className="flex-1 py-3 border border-gray-200 rounded-xl font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={activeAction === 'deposit' ? handleDeposit : handleWithdraw}
                disabled={!amount || parseFloat(amount) <= 0}
                className={`flex-1 py-3 rounded-xl font-semibold text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
                  activeAction === 'deposit'
                    ? 'bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800'
                    : 'bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800'
                }`}
              >
                {activeAction === 'deposit' ? 'Deposit' : 'Withdraw'}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Wallet</h1>
          <p className="text-gray-600">Manage your funds and view transaction history</p>
        </div>

        {/* Balance Card */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 mb-8 text-white">
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-blue-100 mb-2">Total Balance</p>
              <p className="text-4xl font-bold">${user.balance.toFixed(2)}</p>
            </div>
            <div className="bg-white/20 rounded-full p-4">
              <CreditCard className="w-8 h-8" />
            </div>
          </div>
          
          <div className="flex gap-4">
            <button
              onClick={() => setActiveAction('deposit')}
              className="flex-1 bg-white/20 hover:bg-white/30 rounded-xl py-3 px-4 flex items-center justify-center space-x-2 transition-colors"
            >
              <Plus className="w-5 h-5" />
              <span className="font-semibold">Deposit</span>
            </button>
            <button
              onClick={() => setActiveAction('withdraw')}
              className="flex-1 bg-white/20 hover:bg-white/30 rounded-xl py-3 px-4 flex items-center justify-center space-x-2 transition-colors"
            >
              <Minus className="w-5 h-5" />
              <span className="font-semibold">Withdraw</span>
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-blue-50">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500 mb-1">Total Wins</p>
                <p className="text-2xl font-bold text-green-600">${totalWins.toFixed(2)}</p>
              </div>
              <div className="bg-green-100 rounded-lg p-3">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-sm border border-blue-50">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500 mb-1">Total Deposits</p>
                <p className="text-2xl font-bold text-blue-600">${totalDeposits.toFixed(2)}</p>
              </div>
              <div className="bg-blue-100 rounded-lg p-3">
                <Plus className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-sm border border-blue-50">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500 mb-1">Total Withdrawals</p>
                <p className="text-2xl font-bold text-red-600">${totalWithdraws.toFixed(2)}</p>
              </div>
              <div className="bg-red-100 rounded-lg p-3">
                <Minus className="w-6 h-6 text-red-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Transaction History */}
        <div className="bg-white rounded-2xl shadow-sm border border-blue-50 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-gray-900">Transaction History</h3>
            <div className="flex items-center space-x-4">
              <Filter className="w-5 h-5 text-gray-400" />
              <select
                value={selectedFilter}
                onChange={(e) => setSelectedFilter(e.target.value)}
                className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Transactions</option>
                <option value="deposit">Deposits</option>
                <option value="withdraw">Withdrawals</option>
                <option value="win">Wins</option>
                <option value="bet">Bets</option>
              </select>
            </div>
          </div>

          <div className="space-y-4">
            {filteredTransactions.map((transaction) => (
              <div key={transaction.id} className="flex items-center justify-between py-4 border-b border-gray-100 last:border-b-0">
                <div className="flex items-center">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center mr-4 ${
                    transaction.type === 'win' ? 'bg-green-100' :
                    transaction.type === 'deposit' ? 'bg-blue-100' :
                    transaction.type === 'withdraw' ? 'bg-red-100' :
                    'bg-gray-100'
                  }`}>
                    {transaction.type === 'win' && <TrendingUp className="w-6 h-6 text-green-600" />}
                    {transaction.type === 'deposit' && <Plus className="w-6 h-6 text-blue-600" />}
                    {transaction.type === 'withdraw' && <Minus className="w-6 h-6 text-red-600" />}
                    {transaction.type === 'bet' && <TrendingDown className="w-6 h-6 text-gray-600" />}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{transaction.description}</p>
                    <div className="flex items-center text-sm text-gray-500">
                      <Calendar className="w-4 h-4 mr-1" />
                      {transaction.date}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`text-lg font-bold ${transaction.amount > 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {transaction.amount > 0 ? '+' : ''}${Math.abs(transaction.amount).toFixed(2)}
                  </p>
                  <p className="text-sm text-gray-500 capitalize">{transaction.status}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default WalletPage;