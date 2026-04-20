import React from 'react';
import { FiSearch, FiBell, FiUser, FiZap } from 'react-icons/fi';
import { motion } from 'framer-motion';

const Navbar = () => {
  return (
    <nav className="h-20 flex items-center justify-between px-8 glass-morphism sticky top-0 z-40 mb-8 border-b border-white/5 rounded-b-[2rem]">
      <div className="flex items-center gap-4 flex-1">
        <div className="relative w-full max-w-md hidden md:block">
          <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
          <input 
            type="text" 
            placeholder="Search for expenses, chores, or roommates..."
            className="w-full bg-white/5 border border-white/10 rounded-2xl pl-12 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-purple-500/50 transition-all placeholder:text-gray-600"
          />
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="hidden lg:flex items-center gap-2 px-4 py-2 bg-purple-500/10 border border-purple-500/20 rounded-xl">
          <FiZap className="text-purple-400" />
          <span className="text-xs font-bold text-purple-400 uppercase tracking-widest">Room #402</span>
        </div>

        <div className="flex items-center gap-3">
          <button className="relative p-2.5 rounded-xl bg-white/5 border border-white/10 text-gray-400 hover:text-white transition-all">
            <FiBell />
            <span className="absolute top-2 right-2 w-2 h-2 bg-pink-500 rounded-full border-2 border-slate-900"></span>
          </button>
          
          <div className="h-10 w-[1px] bg-white/10 mx-2"></div>

          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-3 cursor-pointer pl-2 pr-1 py-1 rounded-2xl hover:bg-white/5 transition-all"
          >
            <div className="text-right hidden sm:block">
              <p className="text-sm font-bold text-white leading-none">Khushi</p>
              <p className="text-[10px] text-gray-500 font-bold uppercase tracking-tighter mt-1">Head Roomie</p>
            </div>
            <img 
              src="https://api.dicebear.com/7.x/avataaars/svg?seed=Khushi" 
              alt="Profile" 
              className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 p-0.5 shadow-lg shadow-purple-500/20"
            />
          </motion.div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
