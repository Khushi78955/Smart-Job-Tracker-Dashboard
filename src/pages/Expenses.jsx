import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDorm } from '../context/DormContext';
import { 
  FiPlus, 
  FiDollarSign, 
  FiFilter, 
  FiSearch, 
  FiPieChart, 
  FiChevronRight,
  FiCalendar
} from 'react-icons/fi';
import { toast } from 'react-hot-toast';

const Expenses = () => {
  const { expenses, setExpenses, roommates } = useDorm();
  const [showAddForm, setShowAddForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [newExpense, setNewExpense] = useState({ 
    title: '', 
    amount: '', 
    category: 'Food', 
    paidBy: roommates[0]?.name || '' 
  });

  const handleAddExpense = (e) => {
    e.preventDefault();
    if (!newExpense.title || !newExpense.amount) {
      toast.error('Please fill in all fields');
      return;
    }

    const expense = {
      id: Date.now(),
      ...newExpense,
      amount: parseFloat(newExpense.amount),
      date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
    };

    setExpenses([expense, ...expenses]);
    setNewExpense({ title: '', amount: '', category: 'Food', paidBy: roommates[0]?.name || '' });
    setShowAddForm(false);
    toast.success('Expense split and recorded! 💸');
  };

  const categories = ['All', 'Food', 'Utilities', 'Cleaning', 'Electronics', 'Other'];
  
  const filteredExpenses = expenses.filter(exp => {
    const matchesSearch = exp.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'All' || exp.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const totalSpent = expenses.reduce((acc, curr) => acc + curr.amount, 0);
  const perPerson = (totalSpent / roommates.length).toFixed(0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-6xl mx-auto"
    >
      {/* Header & Search */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2 text-glow-purple">Expense Hub</h1>
          <p className="text-gray-400">Manage and split room expenses in one place.</p>
        </div>
        <div className="flex gap-4 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
            <input 
              type="text"
              placeholder="Search expenses..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-2xl pl-12 pr-4 py-3 text-white focus:outline-none focus:border-purple-500/50 transition-all"
            />
          </div>
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-2xl font-bold text-white shadow-lg hover:shadow-purple-500/20 transition-all active:scale-95 whitespace-nowrap"
          >
            <FiPlus /> New Expense
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="glass-card p-6 rounded-3xl group">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 rounded-2xl bg-purple-500/10 text-purple-400">
              <FiPieChart size={24} />
            </div>
          </div>
          <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-1">Total Pool</p>
          <p className="text-3xl font-bold text-white">₹{totalSpent.toLocaleString()}</p>
        </div>
        
        <div className="glass-card p-6 rounded-3xl border border-blue-500/20 bg-blue-500/5">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 rounded-2xl bg-blue-500/10 text-blue-400">
              <FiDollarSign size={24} />
            </div>
            <span className="text-[10px] font-bold text-blue-400 bg-blue-400/10 px-2 py-1 rounded-lg uppercase">Auto-Split</span>
          </div>
          <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-1">Your Share</p>
          <p className="text-3xl font-bold text-white">₹{perPerson}</p>
          <p className="text-[10px] text-gray-500 mt-2 italic">Split equally among {roommates.length} roommates</p>
        </div>

        <div className="glass-card p-6 rounded-3xl overflow-hidden relative">
          <div className="absolute top-0 right-0 w-32 h-32 bg-pink-500/10 blur-3xl -mr-16 -mt-16"></div>
          <h3 className="text-white font-bold mb-4">Quick Split Status</h3>
          <div className="space-y-3">
            {roommates.slice(0, 3).map(r => (
              <div key={r.id} className="flex items-center justify-between">
                <span className="text-xs text-gray-400">{r.name}</span>
                <div className="h-1 flex-1 mx-3 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-purple-500/40 rounded-full" style={{width: '70%'}}></div>
                </div>
                <span className="text-[10px] font-bold text-white">Pending</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Add Form */}
      <AnimatePresence>
        {showAddForm && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="glass-card p-8 rounded-3xl mb-10 border border-purple-500/30">
              <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <FiPlus className="text-purple-400" /> Add Shared Cost
              </h2>
              <form onSubmit={handleAddExpense} className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-gray-500 uppercase ml-1">What did you buy?</label>
                  <input
                    type="text"
                    placeholder="e.g. WiFi Bill"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-purple-500"
                    value={newExpense.title}
                    onChange={(e) => setNewExpense({ ...newExpense, title: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-gray-500 uppercase ml-1">Total Amount (₹)</label>
                  <input
                    type="number"
                    placeholder="0.00"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-purple-500"
                    value={newExpense.amount}
                    onChange={(e) => setNewExpense({ ...newExpense, amount: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-gray-500 uppercase ml-1">Category</label>
                  <select
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-purple-500 cursor-pointer"
                    value={newExpense.category}
                    onChange={(e) => setNewExpense({ ...newExpense, category: e.target.value })}
                  >
                    {categories.filter(c => c !== 'All').map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
                <div className="flex items-end">
                  <button type="submit" className="w-full bg-purple-500 hover:bg-purple-600 text-white h-[48px] rounded-xl font-bold transition-all shadow-lg shadow-purple-500/20 active:scale-95">
                    Split Expense
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Category Tabs */}
      <div className="flex gap-2 mb-8 overflow-x-auto pb-2 no-scrollbar">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-6 py-2 rounded-xl text-sm font-medium transition-all whitespace-nowrap ${
              activeCategory === cat 
                ? 'bg-purple-500 text-white shadow-lg shadow-purple-500/20' 
                : 'bg-white/5 text-gray-400 hover:bg-white/10 border border-white/5'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Expense Cards List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredExpenses.map((exp) => (
            <motion.div
              key={exp.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="glass-card p-6 rounded-3xl border border-white/5 hover:border-purple-500/30 transition-all group relative"
            >
              <div className="flex justify-between items-start mb-6">
                <div className={`p-3 rounded-2xl text-xl ${
                  exp.category === 'Food' ? 'bg-orange-500/10 text-orange-400' :
                  exp.category === 'Utilities' ? 'bg-blue-500/10 text-blue-400' :
                  exp.category === 'Cleaning' ? 'bg-green-500/10 text-green-400' :
                  'bg-purple-500/10 text-purple-400'
                }`}>
                  <FiDollarSign />
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-white">₹{exp.amount}</p>
                  <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">{exp.category}</p>
                </div>
              </div>

              <h3 className="text-white font-bold text-lg mb-4 group-hover:text-purple-400 transition-colors">{exp.title}</h3>
              
              <div className="flex items-center justify-between pt-4 border-t border-white/5">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center text-[10px] font-bold text-white border border-white/10">
                    {exp.paidBy[0]}
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-500 uppercase font-bold tracking-tighter">Paid By</p>
                    <p className="text-xs text-gray-300">{exp.paidBy}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-gray-500">
                  <FiCalendar size={12} />
                  <span className="text-[10px] font-medium">{exp.date}</span>
                </div>
              </div>

              <button className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity p-2 text-gray-500 hover:text-white">
                <FiChevronRight />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {filteredExpenses.length === 0 && (
        <div className="text-center py-20 bg-white/5 rounded-3xl border border-dashed border-white/10">
          <FiDollarSign className="mx-auto text-5xl text-gray-600 mb-4" />
          <p className="text-gray-400">No expenses found for this category or search.</p>
        </div>
      )}
    </motion.div>
  );
};

export default Expenses;
