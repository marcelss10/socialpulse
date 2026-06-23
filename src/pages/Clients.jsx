import React, { useState } from 'react';
import { Plus, Search, Edit2, Trash2, Globe, Users, BarChart2, X, Check } from 'lucide-react';
import Header from '../components/Header';
import { useApp } from '../hooks/useApp';
import { networkIcons } from '../data/mockData';

function ClientModal({ client, onClose, onSave }) {
  const [form, setForm] = useState(client || {
    name: '', industry: '', logo: '🏢', color: '#6366f1',
    networks: [], team: [], status: 'active', followers: 0, engagement: '0%', posts: 0
  });
  const networks = ['instagram', 'facebook', 'linkedin', 'tiktok', 'pinterest', 'youtube'];
  const emojis = ['🏢', '🚀', '☕', '💪', '👗', '🏗️', '🎵', '📱', '🍕', '🌿', '💎', '🎯'];

  const toggle = (arr, val) => arr.includes(val) ? arr.filter(x => x !== val) : [...arr, val];

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-surface-900 border border-surface-700 rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-surface-800">
          <h2 className="text-lg font-display font-bold text-white">{client ? 'Editar Cliente' : 'Novo Cliente'}</h2>
          <button onClick={onClose} className="btn-ghost p-1"><X size={18} /></button>
        </div>
        <div className="p-6 space-y-4">
          <div className="flex gap-4 items-start">
            <div>
              <label className="label">Emoji</label>
              <div className="grid grid-cols-6 gap-1">
                {emojis.map(e => (
                  <button key={e} onClick={() => setForm(f => ({ ...f, logo: e }))}
                    className={`p-1.5 rounded text-lg text-center transition-colors ${form.logo === e ? 'bg-brand-600/30 ring-1 ring-brand-500' : 'hover:bg-surface-700'}`}>
                    {e}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex-1 space-y-3">
              <div>
                <label className="label">Nome da Empresa</label>
                <input className="input" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="Ex: TechVision Ltda" />
              </div>
              <div>
                <label className="label">Setor</label>
                <input className="input" value={form.industry} onChange={e => setForm(f => ({ ...f, industry: e.target.value }))} placeholder="Ex: Tecnologia" />
              </div>
            </div>
          </div>
          <div>
            <label className="label">Cor do cliente</label>
            <input type="color" className="h-9 w-full rounded-lg border border-surface-700 bg-surface-800 cursor-pointer" value={form.color} onChange={e => setForm(f => ({ ...f, color: e.target.value }))} />
          </div>
          <div>
            <label className="label">Redes Sociais</label>
            <div className="flex flex-wrap gap-2">
              {networks.map(n => (
                <button key={n} onClick={() => setForm(f => ({ ...f, networks: toggle(f.networks, n) }))}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm border transition-colors ${form.networks.includes(n) ? 'border-brand-500 bg-brand-600/20 text-brand-300' : 'border-surface-700 hover:border-surface-600 text-surface-400'}`}>
                  <span>{networkIcons[n]}</span>
                  <span className="capitalize">{n}</span>
                  {form.networks.includes(n) && <Check size={12} />}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="label">Status</label>
            <select className="input" value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value }))}>
              <option value="active">Ativo</option>
              <option value="pending">Pendente</option>
              <option value="inactive">Inativo</option>
            </select>
          </div>
          <div className="flex gap-3 pt-2">
            <button onClick={onClose} className="btn-secondary flex-1 justify-center">Cancelar</button>
            <button onClick={() => { onSave(form); onClose(); }} className="btn-primary flex-1 justify-center">
              {client ? 'Salvar' : 'Criar Cliente'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Clients() {
  const { clients, addClient, updateClient } = useApp();
  const [search, setSearch] = useState('');
  const [modal, setModal] = useState(null); // null | 'new' | client object

  const filtered = clients.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.industry?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex-1 overflow-y-auto">
      <Header
        title="Gestão de Clientes"
        subtitle={`${clients.filter(c => c.status === 'active').length} clientes ativos`}
        action={{ label: 'Novo Cliente', onClick: () => setModal('new') }}
      />
      <div className="p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="relative flex-1 max-w-sm">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-500" />
            <input className="input pl-9" placeholder="Buscar clientes..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map(client => (
            <div key={client.id} className="card-hover p-5 group">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0" style={{ background: client.color + '22', border: `1px solid ${client.color}44` }}>
                  {client.logo}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-semibold text-surface-100 truncate">{client.name}</h3>
                      <p className="text-sm text-surface-400">{client.industry}</p>
                    </div>
                    <span className={`badge flex-shrink-0 ${client.status === 'active' ? 'badge-success' : 'badge-warning'}`}>
                      {client.status === 'active' ? 'Ativo' : 'Pendente'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                <div className="bg-surface-800 rounded-lg p-2">
                  <div className="text-sm font-semibold text-surface-100">{client.posts}</div>
                  <div className="text-xs text-surface-500">Posts</div>
                </div>
                <div className="bg-surface-800 rounded-lg p-2">
                  <div className="text-sm font-semibold text-surface-100">{client.engagement}</div>
                  <div className="text-xs text-surface-500">Engaj.</div>
                </div>
                <div className="bg-surface-800 rounded-lg p-2">
                  <div className="text-sm font-semibold text-surface-100">{(client.followers/1000).toFixed(1)}k</div>
                  <div className="text-xs text-surface-500">Seguid.</div>
                </div>
              </div>

              <div className="mt-3 flex items-center gap-1">
                {client.networks?.map(n => (
                  <span key={n} title={n} className="text-base">{networkIcons[n]}</span>
                ))}
                <div className="ml-auto flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => setModal(client)} className="btn-ghost p-1.5 text-xs"><Edit2 size={14} /></button>
                </div>
              </div>

              {client.team?.length > 0 && (
                <div className="mt-3 flex items-center gap-2 pt-3 border-t border-surface-800">
                  <Users size={13} className="text-surface-500" />
                  <div className="text-xs text-surface-500">{client.team.join(', ')}</div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {modal && (
        <ClientModal
          client={modal === 'new' ? null : modal}
          onClose={() => setModal(null)}
          onSave={(data) => modal === 'new' ? addClient(data) : updateClient(modal.id, data)}
        />
      )}
    </div>
  );
}
