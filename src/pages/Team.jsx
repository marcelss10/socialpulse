import React, { useState } from 'react';
import { Plus, Mail, Shield, Edit2, Users, Check, X } from 'lucide-react';
import Header from '../components/Header';
import { useApp } from '../hooks/useApp';
import { roleConfig } from '../data/mockData';

const permissions = {
  admin: ['Criar posts', 'Editar posts', 'Aprovar posts', 'Gerenciar clientes', 'Gerenciar equipe', 'Acessar relatórios', 'Configurações', 'Financeiro'],
  social_media: ['Criar posts', 'Editar posts', 'Agendar posts', 'Acessar relatórios'],
  designer: ['Criar posts', 'Editar posts', 'Upload de mídia'],
  client: ['Visualizar posts', 'Aprovar posts'],
};

function InviteModal({ onClose }) {
  const [form, setForm] = useState({ name: '', email: '', role: 'social_media' });
  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
      <div className="bg-surface-900 border border-surface-700 rounded-2xl w-full max-w-md">
        <div className="flex items-center justify-between p-6 border-b border-surface-800">
          <h2 className="text-lg font-display font-bold text-white">Convidar Membro</h2>
          <button onClick={onClose} className="btn-ghost p-1"><X size={18} /></button>
        </div>
        <div className="p-6 space-y-4">
          <div>
            <label className="label">Nome completo</label>
            <input className="input" value={form.name} onChange={e => setForm(f => ({...f, name: e.target.value}))} placeholder="Ex: João Silva" />
          </div>
          <div>
            <label className="label">E-mail</label>
            <input type="email" className="input" value={form.email} onChange={e => setForm(f => ({...f, email: e.target.value}))} placeholder="joao@exemplo.com" />
          </div>
          <div>
            <label className="label">Função</label>
            <select className="input" value={form.role} onChange={e => setForm(f => ({...f, role: e.target.value}))}>
              <option value="admin">Administrador</option>
              <option value="social_media">Social Media</option>
              <option value="designer">Designer</option>
              <option value="client">Cliente</option>
            </select>
          </div>
          <div>
            <label className="label">Permissões desta função</label>
            <div className="bg-surface-800 rounded-lg p-3 space-y-1">
              {permissions[form.role]?.map(p => (
                <div key={p} className="flex items-center gap-2 text-sm">
                  <Check size={13} className="text-emerald-400 flex-shrink-0" />
                  <span className="text-surface-300">{p}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="flex gap-3">
            <button onClick={onClose} className="btn-secondary flex-1 justify-center">Cancelar</button>
            <button onClick={onClose} className="btn-primary flex-1 justify-center">
              <Mail size={14} />Enviar Convite
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Team() {
  const { team, clients } = useApp();
  const [showInvite, setShowInvite] = useState(false);
  const [activeTab, setActiveTab] = useState('members');

  return (
    <div className="flex-1 overflow-y-auto">
      <Header title="Gestão da Equipe" subtitle={`${team.length} membros`} action={{ label: 'Convidar', onClick: () => setShowInvite(true) }} />
      <div className="p-6 space-y-4">
        <div className="flex gap-2 mb-2">
          {[{v:'members',l:'Membros'},{v:'permissions',l:'Permissões'},{v:'access',l:'Controle de Acesso'}].map(({v,l}) => (
            <button key={v} onClick={() => setActiveTab(v)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === v ? 'bg-brand-600 text-white' : 'text-surface-400 bg-surface-800 hover:text-surface-200'}`}>
              {l}
            </button>
          ))}
        </div>

        {activeTab === 'members' && (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {team.map(member => {
              const memberClients = clients.filter(c => member.clients?.includes(c.id));
              return (
                <div key={member.id} className="card-hover p-5 group">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-brand-600/20 border border-brand-600/30 flex items-center justify-center font-bold text-brand-300 text-lg flex-shrink-0">
                      {member.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="font-semibold text-surface-100">{member.name}</div>
                          <div className="text-sm text-surface-400">{member.email}</div>
                        </div>
                        <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${member.active ? 'bg-emerald-400' : 'bg-surface-600'}`} />
                      </div>
                      <span className={`${roleConfig[member.role]?.color} badge mt-2`}>{roleConfig[member.role]?.label}</span>
                    </div>
                  </div>
                  {memberClients.length > 0 && (
                    <div className="mt-4 pt-3 border-t border-surface-800">
                      <div className="text-xs text-surface-500 mb-2 flex items-center gap-1"><Users size={11} />Clientes atribuídos</div>
                      <div className="flex flex-wrap gap-1">
                        {memberClients.map(c => (
                          <span key={c.id} className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-surface-800 text-xs text-surface-300 border border-surface-700">
                            {c.logo} {c.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                  <div className="mt-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="btn-ghost text-xs flex-1 justify-center"><Edit2 size={12} />Editar</button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {activeTab === 'permissions' && (
          <div className="card overflow-hidden">
            <div className="p-4 border-b border-surface-800">
              <h3 className="section-title">Matriz de Permissões</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-surface-800">
                    <th className="text-left p-4 text-sm font-semibold text-surface-400">Permissão</th>
                    {Object.keys(roleConfig).map(role => (
                      <th key={role} className="text-center p-4 text-sm font-semibold text-surface-400">{roleConfig[role].label}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-800">
                  {['Criar posts', 'Editar posts', 'Aprovar posts', 'Agendar posts', 'Gerenciar clientes', 'Gerenciar equipe', 'Acessar relatórios', 'Configurações', 'Financeiro', 'Upload de mídia', 'Visualizar posts'].map(perm => (
                    <tr key={perm} className="hover:bg-surface-800/50 transition-colors">
                      <td className="p-4 text-sm text-surface-300">{perm}</td>
                      {Object.keys(permissions).map(role => (
                        <td key={role} className="p-4 text-center">
                          {permissions[role].includes(perm)
                            ? <Check size={16} className="text-emerald-400 mx-auto" />
                            : <X size={16} className="text-surface-700 mx-auto" />}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'access' && (
          <div className="card p-5">
            <h3 className="section-title mb-4">Controle de Acesso por Cliente</h3>
            <div className="space-y-4">
              {clients.map(client => (
                <div key={client.id} className="p-4 bg-surface-800 rounded-xl">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="text-xl">{client.logo}</div>
                    <div className="font-medium text-surface-200">{client.name}</div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {team.map(member => {
                      const hasAccess = member.clients?.includes(client.id);
                      return (
                        <div key={member.id} className={`flex items-center gap-2 px-2 py-1 rounded-lg text-xs border transition-colors ${hasAccess ? 'border-brand-500/50 bg-brand-600/10 text-brand-300' : 'border-surface-700 text-surface-500'}`}>
                          <div className="w-5 h-5 rounded-full bg-surface-700 flex items-center justify-center text-[10px] font-bold">{member.avatar}</div>
                          {member.name.split(' ')[0]}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      {showInvite && <InviteModal onClose={() => setShowInvite(false)} />}
    </div>
  );
}
