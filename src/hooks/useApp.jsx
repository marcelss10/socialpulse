import React, { createContext, useContext, useState, useCallback } from 'react';
import { mockClients, mockPosts, mockTeam, mockNotifications, mockMetrics, mockHashtags, mockTemplates, mockFinancial } from '../data/mockData';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [clients, setClients] = useState(mockClients);
  const [posts, setPosts] = useState(mockPosts);
  const [team, setTeam] = useState(mockTeam);
  const [notifications, setNotifications] = useState(mockNotifications);
  const [metrics] = useState(mockMetrics);
  const [hashtags] = useState(mockHashtags);
  const [templates] = useState(mockTemplates);
  const [financial] = useState(mockFinancial);
  const [currentUser] = useState({ id: 1, name: 'Ana Lima', role: 'admin', avatar: 'AL' });

  const addClient = useCallback((client) => {
    setClients(prev => [...prev, { ...client, id: Date.now() }]);
  }, []);

  const updateClient = useCallback((id, updates) => {
    setClients(prev => prev.map(c => c.id === id ? { ...c, ...updates } : c));
  }, []);

  const addPost = useCallback((post) => {
    setPosts(prev => [...prev, { ...post, id: Date.now() }]);
  }, []);

  const updatePost = useCallback((id, updates) => {
    setPosts(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p));
  }, []);

  const deletePost = useCallback((id) => {
    setPosts(prev => prev.filter(p => p.id !== id));
  }, []);

  const approvePost = useCallback((id) => {
    setPosts(prev => prev.map(p => p.id === id ? { ...p, status: 'scheduled', approvedBy: currentUser.name } : p));
  }, [currentUser.name]);

  const rejectPost = useCallback((id) => {
    setPosts(prev => prev.map(p => p.id === id ? { ...p, status: 'rejected' } : p));
  }, []);

  const markNotificationRead = useCallback((id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  }, []);

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <AppContext.Provider value={{
      clients, addClient, updateClient,
      posts, addPost, updatePost, deletePost, approvePost, rejectPost,
      team,
      notifications, markNotificationRead, unreadCount,
      metrics, hashtags, templates, financial,
      currentUser,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};
