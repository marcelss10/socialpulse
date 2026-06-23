import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users, Calendar, CheckSquare, Clock, TrendingUp, Eye,
  Heart, Bell, AlertCircle, CheckCircle2, XCircle, MessageSquare,
  ArrowRight, Instagram, Zap
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import Header from '../components/Header';
import { useApp } from '../hooks/useApp';
import { statusConfig, networkIcons } from '../data/mockData';

const engagementData = [
  { day: 'Seg', value: 3.2 }, { day: 'Ter', value: 4.1 }, { day: 'Qua', value: 3.8 },
  { day: 'Qui', value: 5.2 }, { day: 'Sex', value: 4.8 }, { day: 'Sáb', value: 6.1 },
  { day: 'Dom', value: 5.4 },
];

const reachData = [
  { day: 'Seg', reach: 8200 }, { day: 'Ter', reach: 9100 }, { day: 'Qua', reach: 7800 },
  { day: 'Qui', reach: 11200 }, { day: 'Sex', reach: 10500 }, { day: 'Sáb', reach: 13400 },
  { day: 'Dom', reach: 12000 },
];

function MetricCard({ icon: Icon, label, value, sub, color = 'brand', onClick }) {
  const colors = {
    brand: 'from-brand-600/20 to-brand-600/5 border-brand-600/30 text-brand-400',
    success: 'from-emerald-600/20 to-emerald-600/5 border-emerald-600/30 text-emerald-400',
    warning: 'from-amber-600/20 to-amber-600/5 border-amber-600/30 text-amber-400',
    info: 'from-blue-600/20 to-blue-600/5 border-blue-600/30 text-blue-400',
    purple: 'from-purple-600/20 to-purple-600/5 border-purple-600/30 text-purple-400',
  };
  return (
    <div
      className={`card bg-gradient-to-br ${colors[color]} p-5 cursor-pointer hover:scale-[1.02] transition-transform`}
      onClick={onClick}
    >
      <div className="flex items-start justify-between mb-3">
        <div className={`p-2 rounded-lg bg-current/10`}>
          <Icon size={20} className={colors[color].split(' ')[3]} />
        </div>
      </div>
      <div className="text-2xl font-display font-bold text-white">{value}</div>
      <div className="text-sm text-surface-400 mt-0.5">{label}</div>
      {sub && <div className="text-xs text-surface-500 mt-1">{sub}</div>}
    </div>
  );
}

export default function Dashboard() {
  const { clients, posts, notifications, metrics, unreadCount } = useApp();
  const navigate = useNavigate();

  const todayPosts = posts.filter(p => p.scheduledAt && p.scheduledAt.startsWith('2026-06-22'));
  const pendingApproval = posts.filter(p => p.status === 'pending_approval');
  const recentNotifs = notifications.slice(0, 4);

  return (
    <div className="flex-1 overflow-y-auto">
      <Header
        title="Dashboard"
        subtitle="Visão geral da sua operação"
        action={{ label: 'Novo Post', onClick: () => navigate('/content') }}
      />
      <div className="p-6 space-y-6">
        {/* Metric Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          <MetricCard icon={Users} label="Clientes Ativos" value={metrics.activeClients} sub={`de ${metrics.totalClients} total`} color="brand" onClick={() => navigate('/clients')} />
          <MetricCard icon={Calendar} label="Posts Hoje" value={metrics.postsToday} sub={`${metrics.publishedToday} publicados`} color="info" onClick={() => navigate('/calendar')} />
          <MetricCard icon={CheckSquare} label="Aprovações" value={pendingApproval.length} sub="aguardando" color="warning" onClick={() => navigate('/approvals')} />
          <MetricCard icon={TrendingUp} label="Engajamento" value={`${metrics.engagement}%`} sub="média semanal" color="success" onClick={() => navigate('/reports')} />
          <MetricCard icon={Eye} label="Alcance" value={`${(metrics.reach/1000).toFixed(1)}k`} sub="esta semana" color="purple" onClick={() => navigate('/reports')} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Charts */}
          <div className="lg:col-span-2 space-y-4">
            <div className="card p-5">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="section-title">Engajamento da Semana</h3>
                  <p className="section-subtitle">Taxa média por dia (%)</p>
                </div>
                <span className="badge-success badge">+12% vs semana anterior</span>
              </div>
              <ResponsiveContainer width="100%" height={180}>
                <AreaChart data={engagementData}>
                  <defs>
                    <linearGradient id="engGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="day" stroke="#475569" tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis stroke="#475569" tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: '8px', color: '#e2e8f0' }} />
                  <Area type="monotone" dataKey="value" stroke="#6366f1" strokeWidth={2} fill="url(#engGrad)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Today's posts */}
            <div className="card p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="section-title">Posts de Hoje</h3>
                <button onClick={() => navigate('/calendar')} className="text-brand-400 hover:text-brand-300 text-sm flex items-center gap-1">
                  Ver calendário <ArrowRight size={14} />
                </button>
              </div>
              {todayPosts.length === 0 ? (
                <div className="text-center py-8 text-surface-500">
                  <Calendar size={32} className="mx-auto mb-2 opacity-50" />
                  <p className="text-sm">Nenhum post agendado para hoje</p>
                </div>
              ) : (
                <div className="space-y-2">
                  {todayPosts.map(post => (
                    <div key={post.id} className="flex items-center gap-3 p-3 rounded-lg bg-surface-800 hover:bg-surface-700 transition-colors cursor-pointer" onClick={() => navigate('/scheduling')}>
                      <div className="text-xl">{networkIcons[post.network]}</div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-surface-200 truncate">{post.title}</div>
                        <div className="text-xs text-surface-500">{post.client} · {post.scheduledAt?.split('T')[1]}</div>
                      </div>
                      <span className={statusConfig[post.status]?.color}>{statusConfig[post.status]?.label}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right column */}
          <div className="space-y-4">
            {/* Pending approvals */}
            <div className="card p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="section-title">Aprovações Pendentes</h3>
                <span className="badge-warning">{pendingApproval.length}</span>
              </div>
              {pendingApproval.length === 0 ? (
                <div className="text-center py-4 text-surface-500 text-sm">Tudo aprovado ✓</div>
              ) : (
                <div className="space-y-2">
                  {pendingApproval.map(post => (
                    <div key={post.id} className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/20 cursor-pointer hover:bg-amber-500/15" onClick={() => navigate('/approvals')}>
                      <div className="text-sm font-medium text-surface-200 truncate">{post.title}</div>
                      <div className="text-xs text-surface-400 mt-0.5">{post.client}</div>
                    </div>
                  ))}
                </div>
              )}
              <button onClick={() => navigate('/approvals')} className="btn-secondary w-full mt-3 justify-center">
                Ver Aprovações
              </button>
            </div>

            {/* Notifications */}
            <div className="card p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="section-title">Notificações</h3>
                {unreadCount > 0 && <span className="badge-danger">{unreadCount} novas</span>}
              </div>
              <div className="space-y-2">
                {recentNotifs.map(n => (
                  <div key={n.id} className={`flex items-start gap-2 p-2 rounded-lg ${n.read ? '' : 'bg-surface-800'}`}>
                    <div className="mt-0.5 flex-shrink-0">
                      {n.type === 'approval' && <Clock size={14} className="text-amber-400" />}
                      {n.type === 'published' && <CheckCircle2 size={14} className="text-emerald-400" />}
                      {n.type === 'error' && <XCircle size={14} className="text-red-400" />}
                      {n.type === 'comment' && <MessageSquare size={14} className="text-blue-400" />}
                    </div>
                    <div>
                      <div className="text-xs text-surface-300 leading-snug">{n.message}</div>
                      <div className="text-xs text-surface-600 mt-0.5">{n.time}</div>
                    </div>
                  </div>
                ))}
              </div>
              <button onClick={() => navigate('/notifications')} className="btn-ghost w-full mt-2 justify-center text-xs">
                Ver todas <ArrowRight size={12} />
              </button>
            </div>

            {/* Clients overview */}
            <div className="card p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="section-title">Clientes</h3>
                <button onClick={() => navigate('/clients')} className="text-brand-400 text-xs hover:text-brand-300">Ver todos</button>
              </div>
              <div className="space-y-2">
                {clients.slice(0, 4).map(c => (
                  <div key={c.id} className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/clients')}>
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center text-lg" style={{ background: c.color + '22' }}>{c.logo}</div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-surface-200 truncate">{c.name}</div>
                      <div className="text-xs text-surface-500">{c.followers?.toLocaleString()} seguidores</div>
                    </div>
                    <div className={`w-2 h-2 rounded-full ${c.status === 'active' ? 'bg-emerald-400' : 'bg-amber-400'}`} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
