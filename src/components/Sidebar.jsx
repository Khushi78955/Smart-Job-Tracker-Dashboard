import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  FiHome, 
  FiDollarSign, 
  FiCheckSquare, 
  FiShoppingCart, 
  FiTool, 
  FiSettings,
  FiLogOut
} from 'react-icons/fi';
import { motion } from 'framer-motion';

const Sidebar = () => {
  const navItems = [
    { name: 'Dashboard', icon: <FiHome />, path: '/' },
    { name: 'Expenses', icon: <FiDollarSign />, path: '/expenses' },
    { name: 'Chores', icon: <FiCheckSquare />, path: '/chores' },
    { name: 'Shopping', icon: <FiShoppingCart />, path: '/shopping' },
    { name: 'Maintenance', icon: <FiTool />, path: '/maintenance' },
    { name: 'Settings', icon: <FiSettings />, path: '/settings' },
  ];

  return (
    <motion.div 
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className="fixed left-0 top-0 h-screen w-64 glass-morphism border-r border-white/10 z-50 flex flex-col p-6"
    >
      <div className="flex items-center gap-3 mb-12">
        <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl flex items-center justify-center neon-glow-purple">
          <span className="text-2xl font-bold text-white">D</span>
        </div>
        <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
          DormMate
        </h1>
      </div>

      <nav className="flex-1 flex flex-col gap-2">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) => `
              flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300
              ${isActive 
                ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30' 
                : 'text-gray-400 hover:bg-white/5 hover:text-white'}
            `}
          >
            <span className="text-xl">{item.icon}</span>
            <span className="font-medium">{item.name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto">
        <button className="flex items-center gap-4 px-4 py-3 w-full text-gray-400 hover:text-red-400 hover:bg-red-400/10 rounded-xl transition-all">
          <FiLogOut className="text-xl" />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </motion.div>
  );
};

export default Sidebar;
