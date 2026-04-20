import React from 'react';
import { motion } from 'framer-motion';
import { useDorm } from '../context/DormContext';
import DashboardCard from '../components/DashboardCard';
import { 
  FiDollarSign, 
  FiCheckSquare, 
  FiShoppingCart, 
  FiTool,
  FiActivity,
  FiUsers,
  FiAlertTriangle,
  FiPhone
} from 'react-icons/fi';
import { 
  PieChart, Pie, Cell, ResponsiveContainer, 
  BarChart, Bar, XAxis, YAxis, Tooltip, Legend 
} from 'recharts';

const Dashboard = () => {
  const { roommates, expenses, chores, shoppingList, complaints, mood, setMood } = useDorm();

  const totalSpend = expenses.reduce((acc, curr) => acc + curr.amount, 0);
  const completedChores = chores.filter(c => c.completed).length;

  // Pie chart data
  const categoryData = [
    { name: 'Utilities', value: 800 },
    { name: 'Food', value: 1200 },
    { name: 'Cleaning', value: 450 },
  ];
  const COLORS = ['#a855f7', '#3b82f6', '#ec4899', '#f59e0b'];

  // Bar chart data (Weekly completion)
  const weeklyData = [
    { name: 'Mon', completed: 4 },
    { name: 'Tue', completed: 3 },
    { name: 'Wed', completed: 5 },
    { name: 'Thu', completed: 2 },
    { name: 'Fri', completed: 6 },
    { name: 'Sat', completed: 4 },
    { name: 'Sun', completed: 7 },
  ];

  const moodColors = {
    'Chill Mode': 'from-blue-500 to-cyan-500',
    'Study Mode': 'from-purple-500 to-indigo-500',
    'Party Mode': 'from-pink-500 to-red-500',
    'Sleep Mode': 'from-slate-700 to-slate-900',
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-7xl mx-auto"
    >
      {/* Header section */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
        <div>
          <h1 className="text-4xl font-bold text-white mb-2">Welcome Back, Roomies! 👋</h1>
          <p className="text-gray-400">Here's what's happening in your shared space today.</p>
        </div>
        
        <div className="flex gap-3">
          {Object.keys(moodColors).map((m) => (
            <button
              key={m}
              onClick={() => setMood(m)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 border ${
                mood === m 
                  ? `bg-gradient-to-r ${moodColors[m]} border-transparent text-white shadow-lg` 
                  : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10'
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <DashboardCard 
          title="Total Monthly Spend" 
          value={`₹${totalSpend}`} 
          icon={<FiDollarSign />} 
          color="bg-purple-500"
          trend="+12%"
        />
        <DashboardCard 
          title="Chores Completed" 
          value={`${completedChores}/${chores.length}`} 
          icon={<FiCheckSquare />} 
          color="bg-blue-500"
          trend="85%"
        />
        <DashboardCard 
          title="Shopping Items" 
          value={shoppingList.length} 
          icon={<FiShoppingCart />} 
          color="bg-pink-500"
        />
        <DashboardCard 
          title="Maintenance Requests" 
          value="2 Pending" 
          icon={<FiTool />} 
          color="bg-amber-500"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Analytics Section */}
        <div className="lg:col-span-2 space-y-8">
          <div className="glass-card p-8 rounded-3xl">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <FiActivity className="text-purple-400" /> Spending Analytics
              </h2>
            </div>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={8}
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ background: '#1e293b', border: 'none', borderRadius: '12px', color: '#fff' }}
                  />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="glass-card p-8 rounded-3xl">
            <h2 className="text-xl font-bold text-white mb-8 flex items-center gap-2">
              <FiCheckSquare className="text-blue-400" /> Weekly Chore Performance
            </h2>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklyData}>
                  <XAxis dataKey="name" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip 
                    cursor={{fill: 'rgba(255,255,255,0.05)'}}
                    contentStyle={{ background: '#1e293b', border: 'none', borderRadius: '12px', color: '#fff' }}
                  />
                  <Bar dataKey="completed" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Anonymous Complaint Box */}
        <div className="lg:col-span-1 space-y-8">
          <div className="glass-card p-8 rounded-3xl border border-white/5 bg-gradient-to-br from-white/5 to-transparent">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <span className="p-2 bg-slate-800 rounded-xl text-lg">🤫</span> Anonymous Complaints
              </h2>
              <button className="text-[10px] font-bold text-purple-400 hover:text-purple-300 uppercase tracking-widest">Post Anonymously</button>
            </div>
            <div className="space-y-4">
              {complaints.map(complaint => (
                <div key={complaint.id} className="p-4 rounded-2xl bg-white/5 border border-white/10 relative group">
                  <p className="text-sm text-gray-300 pr-8 italic">"{complaint.text}"</p>
                  <div className="flex justify-between items-center mt-3">
                    <span className="text-[10px] text-gray-500 font-bold">{complaint.date}</span>
                    <div className="flex gap-2">
                      <button className="text-xs text-gray-400 hover:text-white transition-colors">👍 {complaint.votes}</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Roommates & Activity */}
        <div className="space-y-8">
          <div className="glass-card p-6 rounded-3xl">
            <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <FiUsers className="text-pink-400" /> Roommate Status
            </h2>
            <div className="space-y-4">
              {roommates.map((roommate) => (
                <motion.div 
                  key={roommate.id} 
                  whileHover={{ scale: 1.03 }}
                  className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-pink-500/30 transition-all cursor-default"
                >
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <img src={roommate.avatar} alt={roommate.name} className="w-12 h-12 rounded-2xl bg-purple-500/10 object-cover" />
                      <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-slate-900 ${
                        roommate.status === 'At Hostel' ? 'bg-green-500' : 
                        roommate.status === 'In Class' ? 'bg-blue-500' : 'bg-gray-500'
                      }`}></div>
                    </div>
                    <div>
                      <h4 className="text-white font-bold text-sm">{roommate.name}</h4>
                      <p className="text-[10px] text-gray-400 uppercase tracking-widest">{roommate.status}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-bold text-purple-400">{roommate.score}%</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="glass-card p-6 rounded-3xl">
            <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <FiActivity className="text-blue-400" /> Recent Activity
            </h2>
            <div className="space-y-6">
              {[
                { user: 'Ishita', action: 'added a new expense', time: '2h ago', icon: '💸' },
                { user: 'Aryan', action: 'completed a chore', time: '4h ago', icon: '🧹' },
                { user: 'Mehak', action: 'updated shopping list', time: '1d ago', icon: '🛒' }
              ].map((activity, i) => (
                <div key={i} className="flex gap-4 items-start">
                  <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-sm">
                    {activity.icon}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-300">
                      <span className="text-white font-medium">{activity.user}</span> {activity.action}
                    </p>
                    <p className="text-[10px] text-gray-500 mt-1">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card p-6 rounded-3xl overflow-hidden relative">
            <div className="absolute top-0 right-0 p-4">
              <div className="animate-pulse w-2 h-2 rounded-full bg-green-500 shadow-[0_0_10px_#22c55e]"></div>
            </div>
            <h2 className="text-xl font-bold text-white mb-6">Room Pulse</h2>
            <div className="text-center py-4">
              <div className={`text-4xl font-bold mb-2 bg-gradient-to-r ${moodColors[mood]} bg-clip-text text-transparent transition-all duration-500`}>
                {mood}
              </div>
              <p className="text-gray-400 text-sm">The current vibe of the room.</p>
            </div>
          </div>

          {/* Noise Tracker Widget */}
          <div className="glass-card p-6 rounded-3xl border border-white/5">
            <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <FiActivity className="text-blue-400" /> Noise Tracker
            </h2>
            <div className="flex items-center gap-4 mb-4">
              <div className="flex-1 h-3 bg-white/5 rounded-full overflow-hidden flex gap-0.5">
                {[...Array(12)].map((_, i) => (
                  <div 
                    key={i} 
                    className={`flex-1 rounded-full ${i < 4 ? 'bg-green-500' : i < 8 ? 'bg-blue-500' : 'bg-white/10'}`}
                  ></div>
                ))}
              </div>
              <span className="text-xs font-bold text-blue-400">32 dB</span>
            </div>
            <p className="text-[10px] text-gray-500 uppercase tracking-widest text-center font-bold">Quiet Hours Active (10PM - 8AM)</p>
          </div>

          {/* Emergency Contacts Widget */}
          <div className="glass-card p-6 rounded-3xl bg-red-500/5 border-red-500/20">
            <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <FiAlertTriangle className="text-red-500" /> Emergency
            </h2>
            <div className="space-y-3">
              <div className="flex justify-between items-center p-3 bg-white/5 rounded-2xl border border-white/5">
                <div>
                  <p className="text-xs font-bold text-white">Warden Office</p>
                  <p className="text-[10px] text-gray-400">+91 98765 43210</p>
                </div>
                <button className="p-2 bg-red-500 rounded-xl text-white shadow-lg shadow-red-500/20"><FiPhone size={14}/></button>
              </div>
              <div className="flex justify-between items-center p-3 bg-white/5 rounded-2xl border border-white/5">
                <div>
                  <p className="text-xs font-bold text-white">Security Desk</p>
                  <p className="text-[10px] text-gray-400">Ext: 104</p>
                </div>
                <button className="p-2 bg-red-500 rounded-xl text-white shadow-lg shadow-red-500/20"><FiPhone size={14}/></button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Dashboard;
