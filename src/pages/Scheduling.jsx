import React, { useState } from 'react';
import { Clock, Calendar, Repeat, Zap, List, Plus, Edit2, Trash2 } from 'lucide-react';
import Header from '../components/Header';
import { useApp } from '../hooks/useApp';
import { networkIcons, statusConfig } from '../data/mockData';

const suggestedTimes = [
  { time: '08:00', score: 92, label: 'Ótimo horário — pico de manhã' },
  { time: '12:00', score: 88, label: 'Bom — horário de almoço' },
  { time: '18:30', score: 95, label: 'Melhor horário — fim de tarde' },
  { time: '21:00', score: 78, label: 'Bom — noite' },
];

export default function Scheduling() {
  const { posts, updatePost, deletePost } = useApp();
  const [selectedPost, setSelectedPost] = useState(null);
  const [scheduleDate, setScheduleDate] = useState('2026-06-22');
  const [scheduleTime, setScheduleTime] = useState('18:30');

  const scheduledPosts = posts.filter(p => p.status === 'scheduled' || p.status === 'pending_approval');
  const queue = [...posts].filter(p => p.scheduledAt).sort((a, b) => a.scheduledAt.localeCompare(b.scheduledAt));

  const handleSchedule = () => {
    if (!selectedPost) return;
    updatePost(selectedPost.id, {
      scheduledAt: `${scheduleDate}T${scheduleTime}`,
      status: 'scheduled',
    });
    setSelectedPost(null);
  };

  return (
    <div className="flex-1 overflow-y-auto">
      <Header title="Agendamento" subtitle="Gerencie a fila de publicações" />
      <div className="p-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: Scheduling form */}
          <div className="lg:col-span-1 space-y-4">
            <div className="card p-5">
              <h3 className="section-title mb-4">Agendar Post</h3>
              <div className="space-y-3">
                <div>
                  <label className="label">Selecionar Post</label>
                  <select className="input text-sm" value={selectedPost?.id || ''} onChange={e => setSelectedPost(posts.find(p => p.id === parseInt(e.target.value)) || null)}>
                    <option value="">Escolha um post...</option>
                    {posts.filter(p => p.status === 'draft' || p.status === 'revision').map(p => (
                      <option key={p.id} value={p.id}>{p.title} — {p.client}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="label">Data</label>
                  <input type="date" className="input" value={scheduleDate} onChange={e => setScheduleDate(e.target.value)} />
                </div>
                <div>
                  <label className="label">Horário</label>
                  <input type="time" className="input" value={scheduleTime} onChange={e => setScheduleTime(e.target.value)} />
                </div>
                <div>
                  <label className="label flex items-center gap-2"><Zap size={12} className="text-brand-400" />Horários Sugeridos pela IA</label>
                  <div className="space-y-2">
                    {suggestedTimes.map(s => (
                      <button key={s.time} onClick={() => setScheduleTime(s.time)}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm border transition-colors ${scheduleTime === s.time ? 'border-brand-500 bg-brand-600/20 text-brand-300' : 'border-surface-700 text-surface-400 hover:border-surface-600'}`}>
                        <span className="font-medium">{s.time}</span>
                        <div className="flex items-center gap-2">
                          <div className="text-xs text-surface-500 hidden md:block">{s.label}</div>
                          <span className={`badge text-xs ${s.score >= 90 ? 'badge-success' : 'badge-warning'}`}>{s.score}%</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="label flex items-center gap-2"><Repeat size={12} />Repetição</label>
                  <select className="input text-sm">
                    <option value="none">Sem repetição</option>
                    <option value="daily">Diário</option>
                    <option value="weekly">Semanal</option>
                    <option value="monthly">Mensal</option>
                  </select>
                </div>
                <button onClick={handleSchedule} disabled={!selectedPost} className="btn-primary w-full justify-center disabled:opacity-50 disabled:cursor-not-allowed">
                  <Calendar size={16} />Agendar Post
                </button>
              </div>
            </div>

            <div className="card p-5">
              <h3 className="section-title mb-3">Agendamento em Massa</h3>
              <p className="text-sm text-surface-400 mb-3">Agende múltiplos posts de uma vez usando um arquivo CSV ou seleção múltipla.</p>
              <button className="btn-secondary w-full justify-center">
                <List size={16} />Upload CSV
              </button>
            </div>
          </div>

          {/* Right: Queue */}
          <div className="lg:col-span-2">
            <div className="card">
              <div className="flex items-center justify-between p-5 border-b border-surface-800">
                <div>
                  <h3 className="section-title">Fila de Publicação</h3>
                  <p className="section-subtitle">{queue.length} posts agendados</p>
                </div>
              </div>
              <div className="divide-y divide-surface-800">
                {queue.map(post => (
                  <div key={post.id} className="flex items-center gap-4 p-4 hover:bg-surface-800/50 transition-colors group">
                    <div className="flex-shrink-0 text-2xl">{networkIcons[post.network]}</div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-surface-200 truncate">{post.title}</div>
                      <div className="text-sm text-surface-500">{post.client}</div>
                    </div>
                    <div className="text-center flex-shrink-0">
                      <div className="text-sm font-medium text-surface-200">{post.scheduledAt?.split('T')[1]?.slice(0,5)}</div>
                      <div className="text-xs text-surface-500">{post.scheduledAt?.split('T')[0]}</div>
                    </div>
                    <span className={`badge flex-shrink-0 ${statusConfig[post.status]?.color}`}>{statusConfig[post.status]?.label}</span>
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => updatePost(post.id, { scheduledAt: null, status: 'draft' })} className="btn-ghost p-1.5" title="Remover agendamento">
                        <Trash2 size={14} className="text-red-400" />
                      </button>
                    </div>
                  </div>
                ))}
                {queue.length === 0 && (
                  <div className="text-center py-12 text-surface-500">
                    <Clock size={32} className="mx-auto mb-2 opacity-40" />
                    <p className="text-sm">Nenhum post na fila</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
