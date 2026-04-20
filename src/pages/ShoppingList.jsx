import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDorm } from '../context/DormContext';
import { FiPlus, FiShoppingCart, FiTrash2, FiTag } from 'react-icons/fi';
import { toast } from 'react-hot-toast';

const ShoppingList = () => {
  const { shoppingList, setShoppingList, roommates } = useDorm();
  const [newItem, setNewItem] = useState('');
  const [category, setCategory] = useState('Food');

  const addItem = (e) => {
    e.preventDefault();
    if (!newItem) return;

    const item = {
      id: Date.now(),
      item: newItem,
      addedBy: roommates[0].name,
      category: category
    };

    setShoppingList([...shoppingList, item]);
    setNewItem('');
    toast.success(`${newItem} added to the list! 🛒`);
  };

  const removeItem = (id) => {
    setShoppingList(shoppingList.filter(item => item.id !== id));
    toast.error('Item removed');
  };

  const categories = ['Food', 'Cleaning', 'Toiletries', 'Electronics'];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="max-w-4xl mx-auto"
    >
      <header className="mb-10 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Shared Shopping List</h1>
          <p className="text-gray-400">Never run out of essentials again.</p>
        </div>
        <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-2xl text-blue-400 border border-white/10">
          <FiShoppingCart />
        </div>
      </header>

      <div className="glass-card p-8 rounded-3xl mb-8">
        <form onSubmit={addItem} className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <FiTag className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="What do we need?"
              className="w-full bg-white/5 border border-white/10 rounded-2xl pl-12 pr-4 py-4 text-white focus:outline-none focus:border-blue-500 transition-all"
              value={newItem}
              onChange={(e) => setNewItem(e.target.value)}
            />
          </div>
          <div className="flex gap-4">
            <select
              className="bg-white/5 border border-white/10 rounded-2xl px-4 py-4 text-white focus:outline-none focus:border-blue-500 cursor-pointer"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            <button
              type="submit"
              className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white px-8 py-4 rounded-2xl font-bold hover:shadow-[0_0_20px_rgba(59,130,246,0.4)] transition-all active:scale-95"
            >
              Add Item
            </button>
          </div>
        </form>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <AnimatePresence>
          {shoppingList.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8 }}
              layout
              className="glass-card p-5 rounded-2xl border border-white/5 flex items-center justify-between group hover:border-blue-500/30 transition-all"
            >
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold ${
                  item.category === 'Food' ? 'bg-orange-500/20 text-orange-400' :
                  item.category === 'Cleaning' ? 'bg-green-500/20 text-green-400' :
                  item.category === 'Toiletries' ? 'bg-pink-500/20 text-pink-400' :
                  'bg-blue-500/20 text-blue-400'
                }`}>
                  {item.item[0].toUpperCase()}
                </div>
                <div>
                  <h3 className="text-white font-medium">{item.item}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[10px] uppercase tracking-wider text-gray-500 font-bold">{item.category}</span>
                    <span className="text-[10px] text-gray-600">•</span>
                    <span className="text-[10px] text-gray-500">Added by {item.addedBy}</span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => removeItem(item.id)}
                className="p-2 text-gray-600 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100"
              >
                <FiTrash2 />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {shoppingList.length === 0 && (
        <div className="text-center py-20 opacity-30">
          <FiShoppingCart className="mx-auto text-6xl mb-4" />
          <p className="text-xl">The list is empty. Add something!</p>
        </div>
      )}

      {/* Shared Movie Watchlist - A "Wow" social feature */}
      <div className="mt-16">
        <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
          <span className="p-2 bg-purple-500/10 rounded-xl text-purple-400">🎬</span> Shared Movie Watchlist
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { title: 'Inception', votes: 3, status: 'Must Watch' },
            { title: 'The Dark Knight', votes: 2, status: 'Voting' }
          ].map((movie, i) => (
            <div key={i} className="glass-card p-4 rounded-2xl flex items-center justify-between border border-white/5 hover:border-purple-500/20 transition-all">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-xl">🎞️</div>
                <div>
                  <p className="text-white font-bold">{movie.title}</p>
                  <p className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">{movie.status}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-purple-400">{movie.votes} Votes</span>
                <button className="px-3 py-1 bg-purple-500 rounded-lg text-white text-[10px] font-bold uppercase shadow-lg shadow-purple-500/20">Vote</button>
              </div>
            </div>
          ))}
          <button className="glass-card p-4 rounded-2xl border-dashed border-2 border-white/10 flex items-center justify-center gap-2 text-gray-500 hover:text-white transition-all">
            <FiPlus /> Suggest a Movie
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ShoppingList;
