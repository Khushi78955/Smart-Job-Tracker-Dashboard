import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useDorm } from '../context/DormContext';
import { FiUser, FiBell, FiShield, FiUsers, FiSave, FiEdit2 } from 'react-icons/fi';
import { toast } from 'react-hot-toast';

const Settings = () => {
  const { roommates, setRoommates } = useDorm();
  const [profile, setProfile] = useState({ name: 'Khushi', role: 'Head Roomie' });
  const [roomRules, setRoomRules] = useState('1. No loud music after 11 PM.\n2. Clean your own dishes immediately.\n3. Guests must leave by midnight.');

  const handleSave = () => {
    toast.success('Settings saved successfully! ⚙️');
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="max-w-4xl mx-auto pb-20"
    >
      <header className="mb-10">
        <h1 className="text-3xl font-bold text-white mb-2">Room Settings</h1>
        <p className="text-gray-400">Configure your personal and shared space preferences.</p>
      </header>

      <div className="space-y-8">
        {/* Profile Section */}
        <div className="glass-card p-8 rounded-3xl border border-white/5">
          <h2 className="text-xl font-bold text-white mb-8 flex items-center gap-3">
            <FiUser className="text-purple-400" /> My Profile
          </h2>
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="relative group">
              <img 
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=Khushi" 
                alt="Avatar" 
                className="w-24 h-24 rounded-3xl bg-gradient-to-br from-purple-500 to-blue-500 p-1"
              />
              <button className="absolute -bottom-2 -right-2 p-2 bg-slate-800 rounded-xl text-white border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity">
                <FiEdit2 size={14} />
              </button>
            </div>
            <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-gray-500 uppercase ml-1">Display Name</label>
                <input 
                  type="text" 
                  value={profile.name} 
                  onChange={(e) => setProfile({...profile, name: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-purple-500"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-gray-500 uppercase ml-1">Your Role</label>
                <input 
                  type="text" 
                  value={profile.role}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-purple-500"
                  readOnly
                />
              </div>
            </div>
          </div>
        </div>

        {/* Room Coordination Section */}
        <div className="glass-card p-8 rounded-3xl border border-white/5">
          <h2 className="text-xl font-bold text-white mb-8 flex items-center gap-3">
            <FiShield className="text-blue-400" /> Room Governance
          </h2>
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-gray-500 uppercase ml-1">Shared Room Rules</label>
              <textarea 
                rows="4"
                value={roomRules}
                onChange={(e) => setRoomRules(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-4 text-sm text-gray-300 focus:outline-none focus:border-blue-500"
              ></textarea>
            </div>
            
            <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
              <div className="flex items-center gap-4">
                <div className="p-2 bg-blue-500/10 rounded-xl text-blue-400"><FiBell /></div>
                <div>
                  <p className="text-sm font-bold text-white">Quiet Hour Alerts</p>
                  <p className="text-xs text-gray-500">Notify everyone at 10:00 PM</p>
                </div>
              </div>
              <div className="w-12 h-6 bg-blue-500 rounded-full relative cursor-pointer shadow-[0_0_10px_rgba(59,130,246,0.4)]">
                <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Member Management */}
        <div className="glass-card p-8 rounded-3xl border border-white/5">
          <h2 className="text-xl font-bold text-white mb-8 flex items-center gap-3">
            <FiUsers className="text-pink-400" /> Roommates
          </h2>
          <div className="space-y-4">
            {roommates.map(r => (
              <div key={r.id} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5 group">
                <div className="flex items-center gap-3">
                  <img src={r.avatar} alt={r.name} className="w-10 h-10 rounded-xl bg-white/5" />
                  <div>
                    <p className="text-sm font-bold text-white">{r.name}</p>
                    <p className="text-[10px] text-gray-500 uppercase tracking-tighter">Joined Oct 2023</p>
                  </div>
                </div>
                <button className="px-4 py-1.5 rounded-xl border border-red-500/20 text-red-500 text-[10px] font-bold uppercase hover:bg-red-500 hover:text-white transition-all opacity-0 group-hover:opacity-100">
                  Remove
                </button>
              </div>
            ))}
            <button className="w-full py-4 border-2 border-dashed border-white/10 rounded-2xl text-gray-500 font-bold hover:border-purple-500/50 hover:text-purple-400 transition-all flex items-center justify-center gap-2">
              <FiPlus /> Invite New Roommate
            </button>
          </div>
        </div>

        <button 
          onClick={handleSave}
          className="w-full py-4 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-2xl font-bold text-lg shadow-lg shadow-purple-500/20 active:scale-95 transition-all flex items-center justify-center gap-2"
        >
          <FiSave /> Save All Changes
        </button>
      </div>
    </motion.div>
  );
};

export default Settings;
