import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiTool, FiAlertTriangle, FiCheckCircle, FiClock, FiPlus } from 'react-icons/fi';
import { toast } from 'react-hot-toast';

const Maintenance = () => {
  const [requests, setRequests] = useState([
    { id: 1, issue: 'Broken Fan', category: 'Electrical', status: 'Pending', date: '2024-03-20', priority: 'High' },
    { id: 2, issue: 'WiFi Connection Issue', category: 'IT', status: 'In Progress', date: '2024-03-18', priority: 'Medium' },
    { id: 3, issue: 'Tap Leaking', category: 'Plumbing', status: 'Resolved', date: '2024-03-15', priority: 'Low' },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [newRequest, setNewRequest] = useState({ issue: '', category: 'Electrical', priority: 'Medium' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newRequest.issue) return;

    const request = {
      id: Date.now(),
      ...newRequest,
      status: 'Pending',
      date: new Date().toLocaleDateString(),
    };

    setRequests([request, ...requests]);
    setNewRequest({ issue: '', category: 'Electrical', priority: 'Medium' });
    setShowForm(false);
    toast.success('Maintenance request submitted! 🛠️');
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Pending': return 'text-amber-400 bg-amber-400/10 border-amber-400/20';
      case 'In Progress': return 'text-blue-400 bg-blue-400/10 border-blue-400/20';
      case 'Resolved': return 'text-green-400 bg-green-400/10 border-green-400/20';
      default: return 'text-gray-400';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-6xl mx-auto"
    >
      <header className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Maintenance Hub</h1>
          <p className="text-gray-400">Report issues and track repair status.</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-600 rounded-2xl font-bold text-white shadow-lg shadow-amber-500/20 hover:scale-105 transition-all"
        >
          <FiPlus /> Report Issue
        </button>
      </header>

      {showForm && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-8 rounded-3xl mb-10 border border-amber-500/20"
        >
          <h2 className="text-xl font-bold text-white mb-6">Describe the Issue</h2>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="md:col-span-2 space-y-2">
              <label className="text-[10px] font-bold text-gray-500 uppercase">Issue Description</label>
              <input
                type="text"
                placeholder="What's not working?"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-amber-500"
                value={newRequest.issue}
                onChange={(e) => setNewRequest({ ...newRequest, issue: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-gray-500 uppercase">Category</label>
              <select
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-amber-500"
                value={newRequest.category}
                onChange={(e) => setNewRequest({ ...newRequest, category: e.target.value })}
              >
                <option value="Electrical">Electrical</option>
                <option value="Plumbing">Plumbing</option>
                <option value="IT">IT / WiFi</option>
                <option value="Furniture">Furniture</option>
              </select>
            </div>
            <div className="flex items-end">
              <button type="submit" className="w-full h-[48px] bg-amber-500 hover:bg-amber-600 text-white rounded-xl font-bold transition-all active:scale-95">
                Submit Request
              </button>
            </div>
          </form>
        </motion.div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="glass-card p-6 rounded-3xl border-l-4 border-amber-500">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-1">Pending</p>
              <p className="text-3xl font-bold text-white">{requests.filter(r => r.status === 'Pending').length}</p>
            </div>
            <FiAlertTriangle className="text-amber-500 text-3xl opacity-30" />
          </div>
        </div>
        <div className="glass-card p-6 rounded-3xl border-l-4 border-blue-500">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-1">In Progress</p>
              <p className="text-3xl font-bold text-white">{requests.filter(r => r.status === 'In Progress').length}</p>
            </div>
            <FiClock className="text-blue-500 text-3xl opacity-30" />
          </div>
        </div>
        <div className="glass-card p-6 rounded-3xl border-l-4 border-green-500">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-1">Resolved</p>
              <p className="text-3xl font-bold text-white">{requests.filter(r => r.status === 'Resolved').length}</p>
            </div>
            <FiCheckCircle className="text-green-500 text-3xl opacity-30" />
          </div>
        </div>
      </div>

      <div className="glass-card rounded-3xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-gray-400 text-sm border-b border-white/5">
                <th className="px-6 py-4 font-medium uppercase tracking-widest text-[10px]">Issue</th>
                <th className="px-6 py-4 font-medium uppercase tracking-widest text-[10px]">Category</th>
                <th className="px-6 py-4 font-medium uppercase tracking-widest text-[10px]">Date Reported</th>
                <th className="px-6 py-4 font-medium uppercase tracking-widest text-[10px]">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {requests.map((request) => (
                <tr key={request.id} className="hover:bg-white/5 transition-all group">
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-gray-400 group-hover:text-amber-400 transition-colors">
                        <FiTool />
                      </div>
                      <span className="text-white font-medium">{request.issue}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <span className="text-gray-400 text-sm">{request.category}</span>
                  </td>
                  <td className="px-6 py-5">
                    <span className="text-gray-500 text-xs">{request.date}</span>
                  </td>
                  <td className="px-6 py-5">
                    <span className={`px-3 py-1.5 rounded-xl text-[10px] font-bold uppercase border ${getStatusColor(request.status)}`}>
                      {request.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
};

export default Maintenance;
