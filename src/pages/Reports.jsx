import React, { useState } from 'react';
import { Download, TrendingUp, Eye, Heart, Users, BarChart2, Calendar } from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import Header from '../components/Header';
import { useApp } from '../hooks/useApp';

const reachData = [
  { month: 'Jan', reach: 45000, impressions: 98000 },
  { month: 'Fev', reach: 52000, impressions: 112000 },
  { month: 'Mar', reach: 48000, impressions: 104000 },
  { month: 'Abr', reach: 61000, impressions: 138000 },
  { month: 'Mai', reach: 75000, impressions: 167000 },
  { month: 'Jun', reach: 87400, impressions: 214500 },
];

const engagementData = [
  { month: 'Jan', instagram: 3.2, facebook: 1.8, linkedin: 2.4 },
  { month: 'Fev', instagram: 4.1, facebook: 2.1, linkedin: 2.9 },
  { month: 'Mar', instagram: 3.8, facebook: 1.9, linkedin: 3.1 },
  { month: 'Abr', instagram: 5.2, facebook: 2.8, linkedin: 3.8 },
  { month: 'Mai', instagram: 4.8, facebook: 2.4, linkedin: 3.5 },
  { month: 'Jun', instagram: 6.1, facebook: 3.1, linkedin: 4.2 },
];

const networkDistribution = [
  { name: 'Instagram', value: 45, color: '#E1306C' },
  { name: 'Facebook', value: 25, color: '#1877F2' },
  { name: 'LinkedIn', value: 18, color: '#0A66C2' },
  { name: 'TikTok', value: 12, color: '#6366f1' },
];

const followerGrowth = [
  { month: 'Jan', followers: 34500 }, { month: 'Fev', followers: 38200 },
  { month: 'Mar', followers: 41000 }, { month: 'Abr', followers: 46800 },
  { month: 'Mai', followers: 51200 }, { month: 'Jun', followers: 56100 },
];

const tooltipStyle = { background: '#1e293b', border: '1px solid #334155', borderRadius: '8px', color: '#e2e8f0', fontSize: '12px' };

function MetricBox({ icon: Icon, label, value, change, color }) {
  return (
    <div className="card p-5">
      <div className="flex items-center justify-between mb-2">
        <Icon size={18} className={color} />
        <span className="badge-success badge text-xs">+{change}%</span>
      </div>
      <div className="text-2xl font-display font-bold text-white">{value}</div>
      <div className="text-sm text-surface-400 mt-0.5">{label}</div>
    </div>
  );
}

export default function Reports() {
  const { clients } = useApp();
  const [period, setPeriod] = useState('6months');
  const [selectedClient, setSelectedClient] = useState('all');

  return (
    <div className="flex-1 overflow-y-auto">
      <Header title="Relatórios" subtitle="Análise de desempenho e métricas" />
      <div className="p-6 space-y-6">
        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3 justify-between">
          <div className="flex gap-2">
            <select className="input w-auto text-sm py-1.5" value={selectedClient} onChange={e => setSelectedClient(e.target.value)}>
              <option value="all">Todos clientes</option>
              {clients.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
            <div className="flex gap-1 bg-surface-800 rounded-lg p-1">
              {[{v:'30d',l:'30 dias'},{v:'3months',l:'3 meses'},{v:'6months',l:'6 meses'},{v:'year',l:'1 ano'}].map(({v,l}) => (
                <button key={v} onClick={() => setPeriod(v)}
                  className={`px-3 py-1 rounded text-sm font-medium transition-colors ${period === v ? 'bg-brand-600 text-white' : 'text-surface-400 hover:text-surface-200'}`}>
                  {l}
                </button>
              ))}
            </div>
          </div>
          <button className="btn-secondary text-sm">
            <Download size={14} />Exportar PDF
          </button>
        </div>

        {/* Metric cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <MetricBox icon={Eye} label="Alcance Total" value="87.4k" change={16} color="text-brand-400" />
          <MetricBox icon={BarChart2} label="Impressões" value="214.5k" change={23} color="text-purple-400" />
          <MetricBox icon={Heart} label="Engajamento" value="4.42%" change={8} color="text-pink-400" />
          <MetricBox icon={Users} label="Seguidores" value="56.1k" change={12} color="text-emerald-400" />
        </div>

        {/* Charts row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="card p-5">
            <h3 className="section-title mb-1">Alcance & Impressões</h3>
            <p className="section-subtitle mb-4">Últimos 6 meses</p>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={reachData}>
                <defs>
                  <linearGradient id="reachGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="impGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#a855f7" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#a855f7" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" stroke="#475569" tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis stroke="#475569" tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={tooltipStyle} />
                <Area type="monotone" dataKey="reach" stroke="#6366f1" strokeWidth={2} fill="url(#reachGrad)" name="Alcance" />
                <Area type="monotone" dataKey="impressions" stroke="#a855f7" strokeWidth={2} fill="url(#impGrad)" name="Impressões" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="card p-5">
            <h3 className="section-title mb-1">Engajamento por Rede</h3>
            <p className="section-subtitle mb-4">Taxa média (%)</p>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={engagementData}>
                <XAxis dataKey="month" stroke="#475569" tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis stroke="#475569" tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={tooltipStyle} />
                <Bar dataKey="instagram" fill="#E1306C" radius={[3,3,0,0]} name="Instagram" />
                <Bar dataKey="facebook" fill="#1877F2" radius={[3,3,0,0]} name="Facebook" />
                <Bar dataKey="linkedin" fill="#0A66C2" radius={[3,3,0,0]} name="LinkedIn" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Charts row 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="card p-5 lg:col-span-2">
            <h3 className="section-title mb-1">Crescimento de Seguidores</h3>
            <p className="section-subtitle mb-4">Total consolidado</p>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={followerGrowth}>
                <defs>
                  <linearGradient id="followGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" stroke="#475569" tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis stroke="#475569" tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={tooltipStyle} />
                <Area type="monotone" dataKey="followers" stroke="#10b981" strokeWidth={2} fill="url(#followGrad)" name="Seguidores" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="card p-5">
            <h3 className="section-title mb-1">Posts por Rede</h3>
            <p className="section-subtitle mb-4">Distribuição</p>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={networkDistribution} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" paddingAngle={3}>
                  {networkDistribution.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-1 mt-2">
              {networkDistribution.map(n => (
                <div key={n.name} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ background: n.color }} />
                    <span className="text-surface-400">{n.name}</span>
                  </div>
                  <span className="text-surface-300 font-medium">{n.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
