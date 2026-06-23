import React from 'react';
import { Bell, Search, Plus } from 'lucide-react';
import { useApp } from '../hooks/useApp';
import { useNavigate } from 'react-router-dom';

export default function Header({ title, subtitle, action }) {
  const { unreadCount } = useApp();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-10 bg-surface-950/80 backdrop-blur-sm border-b border-surface-800 px-6 py-4 flex items-center justify-between gap-4">
      <div>
        <h1 className="text-xl font-display font-bold text-white">{title}</h1>
        {subtitle && <p className="text-sm text-surface-400 mt-0.5">{subtitle}</p>}
      </div>
      <div className="flex items-center gap-2">
        <div className="relative hidden md:block">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-500" />
          <input type="text" placeholder="Buscar..." className="input pl-9 w-52 text-sm py-1.5" />
        </div>
        <button
          onClick={() => navigate('/notifications')}
          className="relative btn-ghost p-2"
        >
          <Bell size={18} />
          {unreadCount > 0 && (
            <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 rounded-full text-[10px] font-bold text-white flex items-center justify-center">
              {unreadCount}
            </span>
          )}
        </button>
        {action && (
          <button onClick={action.onClick} className="btn-primary">
            <Plus size={16} />
            {action.label}
          </button>
        )}
      </div>
    </header>
  );
}
