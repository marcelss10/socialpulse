import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Grid, List, AlignJustify, Plus } from 'lucide-react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isToday, startOfWeek, endOfWeek, addMonths, subMonths } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import Header from '../components/Header';
import { useApp } from '../hooks/useApp';
import { networkIcons, statusConfig } from '../data/mockData';
import { useNavigate } from 'react-router-dom';

export default function Calendar() {
  const { posts, clients } = useApp();
  const navigate = useNavigate();
  const [view, setView] = useState('month');
  const [currentDate, setCurrentDate] = useState(new Date(2026, 5, 1));
  const [filterClient, setFilterClient] = useState('all');
  const [filterNetwork, setFilterNetwork] = useState('all');

  const filteredPosts = posts.filter(p => {
    if (filterClient !== 'all' && p.clientId !== parseInt(filterClient)) return false;
    if (filterNetwork !== 'all' && p.network !== filterNetwork) return false;
    return true;
  });

  const getPostsForDay = (date) => {
    const dateStr = format(date, 'yyyy-MM-dd');
    return filteredPosts.filter(p => p.scheduledAt?.startsWith(dateStr));
  };

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const calStart = startOfWeek(monthStart, { weekStartsOn: 0 });
  const calEnd = endOfWeek(monthEnd, { weekStartsOn: 0 });
  const days = eachDayOfInterval({ start: calStart, end: calEnd });
  const weekDays = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

  const statusDots = {
    published: 'bg-emerald-400',
    scheduled: 'bg-brand-400',
    pending_approval: 'bg-amber-400',
    draft: 'bg-surface-500',
    revision: 'bg-blue-400',
    rejected: 'bg-red-400',
  };

  return (
    <div className="flex-1 overflow-y-auto">
      <Header title="Calendário de Conteúdo" subtitle="Planeje e visualize seus posts" action={{ label: 'Novo Post', onClick: () => navigate('/content') }} />
      <div className="p-6">
        {/* Controls */}
        <div className="flex flex-wrap items-center gap-3 mb-6">
          <div className="flex items-center gap-1 bg-surface-800 rounded-lg p-1">
            {[{v:'month',icon:Grid,l:'Mês'},{v:'week',icon:AlignJustify,l:'Semana'},{v:'list',icon:List,l:'Lista'}].map(({v,icon:Icon,l}) => (
              <button key={v} onClick={() => setView(v)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded text-sm font-medium transition-colors ${view === v ? 'bg-brand-600 text-white' : 'text-surface-400 hover:text-surface-200'}`}>
                <Icon size={14} />{l}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => setCurrentDate(subMonths(currentDate, 1))} className="btn-ghost p-2"><ChevronLeft size={16} /></button>
            <span className="text-sm font-semibold text-surface-200 w-36 text-center capitalize">
              {format(currentDate, 'MMMM yyyy', { locale: ptBR })}
            </span>
            <button onClick={() => setCurrentDate(addMonths(currentDate, 1))} className="btn-ghost p-2"><ChevronRight size={16} /></button>
          </div>
          <select className="input w-auto text-sm py-1.5" value={filterClient} onChange={e => setFilterClient(e.target.value)}>
            <option value="all">Todos clientes</option>
            {clients.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          <select className="input w-auto text-sm py-1.5" value={filterNetwork} onChange={e => setFilterNetwork(e.target.value)}>
            <option value="all">Todas redes</option>
            {['instagram','facebook','linkedin','tiktok','pinterest','youtube'].map(n => (
              <option key={n} value={n}>{networkIcons[n]} {n}</option>
            ))}
          </select>
        </div>

        {/* Month View */}
        {view === 'month' && (
          <div className="card overflow-hidden">
            <div className="grid grid-cols-7 border-b border-surface-800">
              {weekDays.map(d => (
                <div key={d} className="px-3 py-2 text-xs font-semibold text-surface-500 uppercase text-center">{d}</div>
              ))}
            </div>
            <div className="grid grid-cols-7">
              {days.map((day, idx) => {
                const dayPosts = getPostsForDay(day);
                const inMonth = isSameMonth(day, currentDate);
                const today = isToday(day);
                return (
                  <div key={idx} className={`min-h-[100px] p-2 border-b border-r border-surface-800 ${!inMonth ? 'opacity-30' : ''} ${today ? 'bg-brand-600/10' : 'hover:bg-surface-800/50'} transition-colors`}>
                    <div className={`text-xs font-semibold mb-1 w-6 h-6 flex items-center justify-center rounded-full ${today ? 'bg-brand-600 text-white' : 'text-surface-400'}`}>
                      {format(day, 'd')}
                    </div>
                    <div className="space-y-0.5">
                      {dayPosts.slice(0, 3).map(post => (
                        <div key={post.id} className={`flex items-center gap-1 px-1.5 py-0.5 rounded text-xs cursor-pointer hover:opacity-80 truncate`}
                          style={{ background: clients.find(c => c.id === post.clientId)?.color + '22' }}>
                          <span>{networkIcons[post.network]}</span>
                          <span className="truncate text-surface-300">{post.title}</span>
                        </div>
                      ))}
                      {dayPosts.length > 3 && (
                        <div className="text-xs text-surface-500 px-1">+{dayPosts.length - 3} mais</div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* List View */}
        {view === 'list' && (
          <div className="card divide-y divide-surface-800">
            {filteredPosts.filter(p => p.scheduledAt).sort((a,b) => a.scheduledAt.localeCompare(b.scheduledAt)).map(post => (
              <div key={post.id} className="flex items-center gap-4 p-4 hover:bg-surface-800/50 transition-colors">
                <div className="text-2xl">{networkIcons[post.network]}</div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-surface-200 truncate">{post.title}</div>
                  <div className="text-sm text-surface-500">{post.client} · {post.scheduledAt?.replace('T', ' às ').slice(0,16)}</div>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`badge ${statusConfig[post.status]?.color}`}>{statusConfig[post.status]?.label}</span>
                  <span className="badge badge-neutral capitalize">{post.type}</span>
                </div>
              </div>
            ))}
            {filteredPosts.filter(p => p.scheduledAt).length === 0 && (
              <div className="text-center py-12 text-surface-500">Nenhum post agendado encontrado</div>
            )}
          </div>
        )}

        {/* Week View */}
        {view === 'week' && (
          <div className="card overflow-hidden">
            <div className="grid grid-cols-7 border-b border-surface-800">
              {weekDays.map((d, i) => (
                <div key={d} className="p-3 text-center border-r border-surface-800">
                  <div className="text-xs text-surface-500">{d}</div>
                  <div className="text-lg font-semibold text-surface-200 mt-1">{i + 15}</div>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-7 min-h-[300px]">
              {weekDays.map((_, i) => {
                const dayPosts = filteredPosts.filter(p => {
                  if (!p.scheduledAt) return false;
                  const d = new Date(p.scheduledAt);
                  return d.getDay() === i;
                });
                return (
                  <div key={i} className="border-r border-surface-800 p-2 space-y-1">
                    {dayPosts.map(post => (
                      <div key={post.id} className="p-2 rounded-lg text-xs cursor-pointer" style={{ background: clients.find(c => c.id === post.clientId)?.color + '22' }}>
                        <div className="font-medium text-surface-200 truncate">{post.title}</div>
                        <div className="text-surface-400 mt-0.5">{post.scheduledAt?.split('T')[1]?.slice(0,5)}</div>
                      </div>
                    ))}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Legend */}
        <div className="flex flex-wrap gap-4 mt-4">
          {Object.entries(statusConfig).slice(0,4).map(([k, v]) => (
            <div key={k} className="flex items-center gap-2 text-xs text-surface-400">
              <div className={`w-2.5 h-2.5 rounded-full ${statusDots[k] || 'bg-surface-500'}`} />
              {v.label}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
