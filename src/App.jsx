import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { DormProvider, useDorm } from './context/DormContext';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Expenses from './pages/Expenses';
import Chores from './pages/Chores';
import ShoppingList from './pages/ShoppingList';
import Maintenance from './pages/Maintenance';
import Settings from './pages/Settings';

const ThemeWrapper = ({ children }) => {
  const { mood } = useDorm();

  useEffect(() => {
    const root = document.documentElement;
    switch (mood) {
      case 'Study Mode':
        root.style.setProperty('--accent-primary', 'rgba(168, 85, 247, 0.2)');
        root.style.setProperty('--accent-secondary', 'rgba(79, 70, 229, 0.2)');
        break;
      case 'Party Mode':
        root.style.setProperty('--accent-primary', 'rgba(236, 72, 153, 0.3)');
        root.style.setProperty('--accent-secondary', 'rgba(244, 63, 94, 0.3)');
        break;
      case 'Sleep Mode':
        root.style.setProperty('--accent-primary', 'rgba(30, 41, 59, 0.4)');
        root.style.setProperty('--accent-secondary', 'rgba(15, 23, 42, 0.4)');
        break;
      default: // Chill Mode
        root.style.setProperty('--accent-primary', 'rgba(59, 130, 246, 0.2)');
        root.style.setProperty('--accent-secondary', 'rgba(6, 182, 212, 0.2)');
        break;
    }
  }, [mood]);

  return <div className="flex min-h-screen bg-darker bg-gradient-mesh transition-all duration-1000">{children}</div>;
};

function App() {
  return (
    <DormProvider>
      <Router>
        <ThemeWrapper>
          <Sidebar />
          <main className="flex-1 ml-64 min-h-screen">
            <Navbar />
            <div className="p-8">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/expenses" element={<Expenses />} />
                <Route path="/chores" element={<Chores />} />
                <Route path="/shopping" element={<ShoppingList />} />
                <Route path="/maintenance" element={<Maintenance />} />
                <Route path="/settings" element={<Settings />} />
              </Routes>
            </div>
          </main>
          <Toaster 
            position="top-right"
            toastOptions={{
              className: 'glass-card text-white border-white/10',
              style: {
                background: 'rgba(15, 23, 42, 0.9)',
                backdropFilter: 'blur(10px)',
              }
            }}
          />
        </ThemeWrapper>
      </Router>
    </DormProvider>
  );
}

export default App;
