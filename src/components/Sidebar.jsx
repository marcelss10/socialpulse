import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, Users, Calendar, PenTool, Clock, CheckSquare,
  Send, Image, UserCog, Trello, BarChart2, Sparkles, Bell,
  DollarSign, Settings, ChevronLeft, ChevronRight, Zap
} from 'lucide-react';
import { useApp } from '../hooks/useApp';
import clsx from 'clsx';

const navItems = [
  { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/clients', icon: Users, label: 'Clientes' },
  { path: '/calendar', icon: Calendar, label: 'Calendário' },
  { path: '/content', icon: PenTool, label: 'Conteúdo' },
  { path: '/scheduling', icon: Clock, label: 'Agendamento' },
  { path: '/approvals', icon: CheckSquare, label: 'Aprovações' },
  { path: '/publishing', icon: Send, label: 'Publicação' },
  { path: '/media', icon: Image, label: 'Biblioteca' },
  { path: '/team', icon: UserCog, label: 'Equipe' },
  { path: '/kanban', icon: Trello, label: 'Kanban' },
  { path: '/reports', icon: BarChart2, label: 'Relatórios' },
  { path: '/ai', icon: Sparkles, label: 'IA' },
  { path: '/notifications', icon: Bell, label: 'Notificações' },
  { path: '/financial', icon: DollarSign, label: 'Financeiro' },
  { path: '/settings', icon: Settings, label: 'Configurações' },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const { unreadCount } = useApp();
  const location = useLocation();

  return (
    <aside className={clsx(
      'flex flex-col bg-surface-900 border-r border-surface-800 transition-all duration-300 h-screen sticky top-0',
      collapsed ? 'w-16' : 'w-60'
    )}>
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-4 border-b border-surface-800 min-h-[65px]">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-purple-600 flex items-center justify-center flex-shrink-0 glow">
          <Zap size={16} className="text-white" />
        </div>
        {!collapsed && (
          <div>
            <div className="font-display font-bold text-white text-lg leading-none">SocialPulse</div>
            <div className="text-xs text-surface-500 leading-none mt-0.5">Social Media OS</div>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-0.5 scrollbar-hide">
        {navItems.map(({ path, icon: Icon, label }) => {
          const isActive = path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);
          const isNotif = path === '/notifications';
          return (
            <NavLink
              key={path}
              to={path}
              className={clsx(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 relative',
                isActive
                  ? 'bg-brand-600/20 text-brand-300'
                  : 'text-surface-400 hover:text-surface-100 hover:bg-surface-800'
              )}
              title={collapsed ? label : undefined}
            >
              <Icon size={18} className="flex-shrink-0" />
              {!collapsed && <span>{label}</span>}
              {isNotif && unreadCount > 0 && (
                <span className={clsx(
                  'bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold',
                  collapsed ? 'absolute -top-1 -right-1 w-4 h-4 text-[10px]' : 'ml-auto w-5 h-5'
                )}>
                  {unreadCount}
                </span>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* User + Collapse */}
      <div className="border-t border-surface-800 p-2 space-y-1">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-surface-500 hover:text-surface-300 hover:bg-surface-800 transition-colors text-sm"
        >
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          {!collapsed && <span>Recolher</span>}
        </button>
        <div className="flex items-center gap-3 px-3 py-2">
          <div className="w-7 h-7 rounded-full bg-brand-600 flex items-center justify-center text-xs font-bold text-white flex-shrink-0">AL</div>
          {!collapsed && (
            <div className="min-w-0">
              <div className="text-sm font-medium text-surface-200 truncate">Ana Lima</div>
              <div className="text-xs text-surface-500">Administrador</div>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
