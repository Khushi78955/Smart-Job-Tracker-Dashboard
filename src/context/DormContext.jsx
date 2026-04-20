import React, { createContext, useContext, useState } from 'react';

const DormContext = createContext();

export const useDorm = () => {
  const context = useContext(DormContext);
  if (!context) {
    throw new Error('useDorm must be used within a DormProvider');
  }
  return context;
};

export const DormProvider = ({ children }) => {
  const [roommates, setRoommates] = useState([
    { id: 1, name: 'Aryan', status: 'In Class', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Aryan', score: 85 },
    { id: 2, name: 'Ishita', status: 'At Hostel', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ishita', score: 92 },
    { id: 3, name: 'Kabir', status: 'Sleeping', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Kabir', score: 78 },
    { id: 4, name: 'Mehak', status: 'Out', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mehak', score: 95 },
  ]);

  const [expenses, setExpenses] = useState([
    { id: 1, title: 'WiFi Bill', amount: 800, category: 'Utilities', date: 'Mar 15', paidBy: 'Ishita' },
    { id: 2, title: 'Groceries', amount: 1200, category: 'Food', date: 'Mar 18', paidBy: 'Aryan' },
    { id: 3, title: 'Cleaning Supplies', amount: 450, category: 'Cleaning', date: 'Mar 20', paidBy: 'Mehak' },
  ]);

  const [chores, setChores] = useState([
    { id: 1, title: 'Kitchen Cleaning', assignedTo: 'Aryan', completed: false, deadline: 'Tonight' },
    { id: 2, title: 'Garbage Disposal', assignedTo: 'Kabir', completed: true, deadline: 'Morning' },
    { id: 3, title: 'Laundry Day', assignedTo: 'Mehak', completed: false, deadline: 'Sunday' },
  ]);

  const [shoppingList, setShoppingList] = useState([
    { id: 1, item: 'Milk', addedBy: 'Ishita', category: 'Food' },
    { id: 2, item: 'Dish Soap', addedBy: 'Mehak', category: 'Cleaning' },
    { id: 3, item: 'Bread', addedBy: 'Kabir', category: 'Food' },
  ]);

  const [complaints, setComplaints] = useState([
    { id: 1, text: 'Music is too loud after 11 PM', date: 'Mar 20', votes: 2 },
  ]);

  const [mood, setMood] = useState('Chill Mode');

  const updateChoreStatus = (choreId) => {
    setChores(prevChores => prevChores.map(chore => {
      if (chore.id === choreId) {
        const isNowCompleted = !chore.completed;
        // Update roommate score if completed
        if (isNowCompleted) {
          setRoommates(prevRoommates => prevRoommates.map(r => 
            r.name === chore.assignedTo ? { ...r, score: Math.min(100, r.score + 5) } : r
          ));
        }
        return { ...chore, completed: isNowCompleted };
      }
      return chore;
    }));
  };

  const value = {
    roommates,
    expenses,
    chores,
    shoppingList,
    complaints,
    mood,
    setMood,
    setExpenses,
    setChores,
    updateChoreStatus,
    setShoppingList,
    setComplaints,
    setRoommates
  };

  return <DormContext.Provider value={value}>{children}</DormContext.Provider>;
};
