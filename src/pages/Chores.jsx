import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDorm } from '../context/DormContext';
import { 
  FiCheckCircle, 
  FiCircle, 
  FiAward, 
  FiClock, 
  FiPlus, 
  FiX, 
  FiUser,
  FiCalendar,
  FiTrendingUp
} from 'react-icons/fi';
import { toast } from 'react-hot-toast';

const Chores = () => {
  const { chores, setChores, roommates, updateChoreStatus } = useDorm();
  const [showModal, setShowModal] = useState(false);
  const [newChore, setNewChore] = useState({ title: '', assignedTo: roommates[0]?.name || '', deadline: '' });

  const toggleChore = (id) => {
    updateChoreStatus(id);
  };

  const handleAddChore = (e) => {
    e.preventDefault();
    if (!newChore.title || !newChore.deadline) {
      toast.error('Please fill in all fields');
      return;
    }
    const chore = {
      id: Date.now(),
      ...newChore,
      completed: false
    };
    setChores([...chores, chore]);
    setNewChore({ title: '', assignedTo: roommates[0]?.name || '', deadline: '' });
    setShowModal(false);
    toast.success('Chore assigned! 📋');
  };

  const completedCount = chores.filter(c => c.completed).length;
  const progressPercent = chores.length > 0 ? (completedCount / chores.length) * 100 : 0;
  const sortedRoommates = [...roommates].sort((a, b) => b.score - a.score);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="max-w-7xl mx-auto"
    >
      <header className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2 text-glow-blue">Chore Command</h1>
          <p className="text-gray-400">Manage tasks and keep the vibe clean.</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl font-bold text-white shadow-lg shadow-blue-500/20 hover:scale-105 transition-all"
        >
          <FiPlus /> New Chore
        </button>
      </header>

      {/* Progress Section */}
      <div className="glass-card p-8 rounded-3xl mb-10 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 blur-3xl -mr-32 -mt-32"></div>
        <div className="flex flex-col md:flex-row items-center gap-8 relative z-10">
          <div className="flex-1 w-full">
            <div className="flex justify-between items-end mb-4">
              <div>
                <h2 className="text-xl font-bold text-white mb-1">Room Cleanliness</h2>
                <p className="text-sm text-gray-400">Target: 100% completion by Sunday</p>
              </div>
              <span className="text-2xl font-bold text-blue-400">{progressPercent.toFixed(0)}%</span>
            </div>
            <div className="h-4 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${progressPercent}%` }}
                className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 shadow-[0_0_15px_rgba(59,130,246,0.5)]"
              />
            </div>
          </div>
          <div className="flex gap-4">
            <div className="text-center px-6 border-r border-white/10">
              <p className="text-2xl font-bold text-white">{chores.length - completedCount}</p>
              <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Pending</p>
            </div>
            <div className="text-center px-6">
              <p className="text-2xl font-bold text-green-400">{completedCount}</p>
              <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Done</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Chore Cards Grid */}
        <div className="lg:col-span-2">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <AnimatePresence mode="popLayout">
              {chores.map((chore) => (
                <motion.div
                  key={chore.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className={`glass-card p-6 rounded-3xl border border-white/5 transition-all group ${
                    chore.completed ? 'opacity-60 grayscale-[0.5]' : 'hover:border-blue-500/30'
                  }`}
                >
                  <div className="flex justify-between items-start mb-6">
                    <div className={`p-3 rounded-2xl ${chore.completed ? 'bg-green-500/10 text-green-400' : 'bg-blue-500/10 text-blue-400'}`}>
                      {chore.completed ? <FiCheckCircle size={20} /> : <FiClock size={20} />}
                    </div>
                    <button 
                      onClick={() => toggleChore(chore.id)}
                      className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all ${
                        chore.completed 
                          ? 'bg-green-500/20 text-green-400' 
                          : 'bg-white/5 text-gray-400 hover:bg-blue-500 hover:text-white'
                      }`}
                    >
                      {chore.completed ? 'Completed' : 'Mark Done'}
                    </button>
                  </div>

                  <h3 className={`text-lg font-bold mb-4 ${chore.completed ? 'text-gray-500 line-through' : 'text-white'}`}>
                    {chore.title}
                  </h3>

                  <div className="flex items-center justify-between pt-4 border-t border-white/5">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-blue-500/20 border border-blue-500/30 flex items-center justify-center text-[10px] font-bold text-blue-400">
                        {chore.assignedTo[0]}
                      </div>
                      <span className="text-xs text-gray-300 font-medium">{chore.assignedTo}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-500">
                      <FiCalendar size={12} />
                      <span className="text-[10px] font-bold uppercase">{chore.deadline}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* Leaderboard Column */}
        <div className="space-y-6">
          <div className="glass-card p-6 rounded-3xl">
            <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <FiAward className="text-amber-400" /> Top Roommies
            </h2>
            <div className="space-y-6">
              {sortedRoommates.map((roommate, index) => (
                <div key={roommate.id} className="relative flex items-center gap-4">
                  <div className="relative">
                    <div className={`w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center border-2 ${
                      index === 0 ? 'border-amber-400' : 'border-white/10'
                    }`}>
                      <img src={roommate.avatar} alt={roommate.name} className="w-10 h-10 rounded-xl" />
                    </div>
                    {index === 0 && (
                      <div className="absolute -top-2 -right-2 text-xl">🏆</div>
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-end mb-1">
                      <span className="text-white font-bold text-sm">{roommate.name}</span>
                      <span className="text-[10px] font-bold text-blue-400 uppercase">{roommate.score} PTS</span>
                    </div>
                    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${roommate.score}%` }}
                        className={`h-full rounded-full ${
                          index === 0 ? 'bg-amber-400' : 'bg-blue-500'
                        }`}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="glass-card p-6 rounded-3xl bg-gradient-to-br from-purple-500/5 to-blue-500/5 border border-white/5">
            <h3 className="text-white font-bold mb-2 flex items-center gap-2">
              <FiTrendingUp className="text-purple-400" /> Recent Achievement
            </h3>
            <p className="text-xs text-gray-400">Ishita just earned the "Clean Freak" badge for 5 consecutive chores!</p>
          </div>
        </div>
      </div>

      {/* Add Chore Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowModal(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="glass-card w-full max-w-md p-8 rounded-[2rem] relative z-10 border border-white/10"
            >
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-bold text-white">Assign New Chore</h2>
                <button 
                  onClick={() => setShowModal(false)}
                  className="p-2 hover:bg-white/5 rounded-full text-gray-400"
                >
                  <FiX size={24} />
                </button>
              </div>
              <form onSubmit={handleAddChore} className="space-y-6">
                <div>
                  <label className="text-[10px] font-bold text-gray-500 uppercase ml-1 block mb-2">Chore Title</label>
                  <input
                    type="text"
                    placeholder="e.g. Clean the Microwave"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-4 text-white focus:outline-none focus:border-blue-500"
                    value={newChore.title}
                    onChange={(e) => setNewChore({...newChore, title: e.target.value})}
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-gray-500 uppercase ml-1 block mb-2">Assign To</label>
                  <select
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-4 text-white focus:outline-none focus:border-blue-500 appearance-none"
                    value={newChore.assignedTo}
                    onChange={(e) => setNewChore({...newChore, assignedTo: e.target.value})}
                  >
                    {roommates.map(r => (
                      <option key={r.id} value={r.name}>{r.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-[10px] font-bold text-gray-500 uppercase ml-1 block mb-2">Due Date / Time</label>
                  <input
                    type="text"
                    placeholder="e.g. Tonight, Monday Morning"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-4 text-white focus:outline-none focus:border-blue-500"
                    value={newChore.deadline}
                    onChange={(e) => setNewChore({...newChore, deadline: e.target.value})}
                  />
                </div>
                <button type="submit" className="w-full py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-2xl font-bold text-lg shadow-lg shadow-blue-500/20 active:scale-95 transition-all">
                  Assign Task
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Chores;
