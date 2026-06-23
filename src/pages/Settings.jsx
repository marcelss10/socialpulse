import React, { useState } from 'react';
import {
  Link, Palette, Building2, Globe, Plug, Check, X,
  RefreshCw, Plus, ChevronRight, Shield, Bell, Zap
} from 'lucide-react';
import Header from '../components/Header';
import { networkIcons } from '../data/mockData';

const connectedNetworks = [
  { id: 'instagram', name: 'Instagram', connected: true, account: '@socialpulse_demo', expires: '2027-01-15' },
  { id: 'facebook', name: 'Facebook', connected: true, account: 'SocialPulse Page', expires: '2027-03-20' },
  { id: 'linkedin', name: 'LinkedIn', connected: true, account: 'SocialPulse Agency', expires: '2026-12-01' },
  { id: 'tiktok', name: 'TikTok', connected: false, account: null, expires: null },
  { id: 'pinterest', name: 'Pinterest', connected: false, account: null, expires: null },
  { id: 'youtube', name: 'YouTube', connected: true, account: 'SocialPulse Channel', expires: '2027-06-10' },
];

const integrations = [
  { id: 'canva', name: 'Canva', icon: '🎨', connected: true, desc: 'Importe designs diretamente do Canva' },
  { id: 'drive', name: 'Google Drive', icon: '📁', connected: true, desc: 'Salve mídias no Google Drive' },
  { id: 'zapier', name: 'Zapier', icon: '⚡', connected: false, desc: 'Automatize com Zapier' },
  { id: 'slack', name: 'Slack', icon: '💬', connected: false, desc: 'Notificações via Slack' },
  { id: 'hubspot', name: 'HubSpot', icon: '🔶', connected: false, desc: 'Sincronize com CRM' },
  { id: 'notion', name: 'Notion', icon: '📓', connected: false, desc: 'Gerencie briefs no Notion' },
];

const tabs = [
  { v: 'networks', l: 'Redes Conectadas', icon: Link },
  { v: 'templates', l: 'Templates', icon: Palette },
  { v: 'agency', l: 'Agência', icon: Building2 },
  { v: 'whitelabel', l: 'White Label', icon: Globe },
  { v: 'integrations', l: 'Integrações', icon: Plug },
  { v: 'security', l: 'Segurança', icon: Shield },
];

const Toggle = ({ val, onChange }) => (
  <button
    onClick={() => onChange(!val)}
    className={`relative w-11 h-6 rounded-full transition-colors flex-shrink-0 ${val ? 'bg-brand-500' : 'bg-surface-700'}`}
  >
    <div className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white shadow transition-transform ${val ? 'translate-x-5' : ''}`} />
  </button>
);

export default function Settings() {
  const [activeTab, setActiveTab] = useState('networks');
  const [agencyForm, setAgencyForm] = useState({
    name: 'SocialPulse Agency',
    email: 'contato@socialpulse.com',
    phone: '(41) 99999-0000',
    website: 'www.socialpulse.com',
    cnpj: '12.345.678/0001-90',
  });
  const [wlForm, setWlForm] = useState({
    enabled: false,
    appName: 'MeuApp Social',
    primaryColor: '#6366f1',
    logoUrl: '',
    domain: '',
    removeCredits: false,
  });
  const [networks, setNetworks] = useState(connectedNetworks);
  const [integrList, setIntegrList] = useState(integrations);

  const toggleNetwork = (id) => {
    setNetworks(prev => prev.map(n => n.id === id ? { ...n, connected: !n.connected } : n));
  };

  const toggleIntegr = (id) => {
    setIntegrList(prev => prev.map(i => i.id === id ? { ...i, connected: !i.connected } : i));
  };

  return (
    <div className="flex-1 overflow-y-auto">
      <Header title="Configurações" subtitle="Personalize e configure sua plataforma" />
      <div className="p-6">
        <div className="flex gap-6">
          {/* Sidebar nav */}
          <div className="w-52 flex-shrink-0">
            <nav className="space-y-1">
              {tabs.map(({ v, l, icon: Icon }) => (
                <button
                  key={v}
                  onClick={() => setActiveTab(v)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-left transition-colors ${
                    activeTab === v
                      ? 'bg-brand-600/20 text-brand-300'
                      : 'text-surface-400 hover:text-surface-200 hover:bg-surface-800'
                  }`}
                >
                  <Icon size={16} />
                  {l}
                  <ChevronRight size={14} className="ml-auto" />
                </button>
              ))}
            </nav>
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            {/* Networks */}
            {activeTab === 'networks' && (
              <div className="space-y-4">
                <div>
                  <h2 className="section-title">Redes Sociais Conectadas</h2>
                  <p className="section-subtitle mt-1">Conecte as redes sociais para publicação automática</p>
                </div>
                <div className="space-y-3">
                  {networks.map(n => (
                    <div key={n.id} className="card p-4 flex items-center gap-4">
                      <div className="text-2xl">{networkIcons[n.id]}</div>
                      <div className="flex-1 min-w-0">
                        <div className="font-medium text-surface-200">{n.name}</div>
                        {n.connected ? (
                          <div className="text-xs text-surface-500">{n.account} · Expira {n.expires}</div>
                        ) : (
                          <div className="text-xs text-surface-600">Não conectado</div>
                        )}
                      </div>
                      {n.connected ? (
                        <div className="flex items-center gap-2">
                          <span className="badge-success badge flex items-center gap-1"><Check size={10} />Conectado</span>
                          <button onClick={() => toggleNetwork(n.id)} className="btn-ghost text-xs py-1 px-2 text-red-400">Desconectar</button>
                          <button className="btn-ghost text-xs py-1 px-2"><RefreshCw size={12} />Renovar</button>
                        </div>
                      ) : (
                        <button onClick={() => toggleNetwork(n.id)} className="btn-primary text-xs py-1.5 px-3">
                          <Plus size={12} />Conectar
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Templates */}
            {activeTab === 'templates' && (
              <div className="space-y-4">
                <div>
                  <h2 className="section-title">Templates de Assinatura</h2>
                  <p className="section-subtitle mt-1">Configure assinaturas padrão para legendas e e-mails</p>
                </div>
                <div className="card p-5 space-y-4">
                  <div>
                    <label className="label">Assinatura padrão de legenda</label>
                    <textarea className="input resize-none" rows={3} defaultValue="📲 Acompanhe mais conteúdos no nosso perfil!" />
                  </div>
                  <div>
                    <label className="label">Assinatura de e-mail</label>
                    <textarea className="input resize-none" rows={4} defaultValue="Atenciosamente,&#10;Equipe SocialPulse&#10;contato@socialpulse.com" />
                  </div>
                  <div>
                    <label className="label">Rodapé padrão para aprovações</label>
                    <textarea className="input resize-none" rows={2} defaultValue="Este conteúdo foi criado pela equipe SocialPulse." />
                  </div>
                  <button className="btn-primary">
                    <Check size={14} />Salvar Templates
                  </button>
                </div>
              </div>
            )}

            {/* Agency */}
            {activeTab === 'agency' && (
              <div className="space-y-4">
                <div>
                  <h2 className="section-title">Dados da Agência</h2>
                  <p className="section-subtitle mt-1">Informações usadas em contratos e relatórios</p>
                </div>
                <div className="card p-5 space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="label">Nome da agência</label>
                      <input className="input" value={agencyForm.name} onChange={e => setAgencyForm(f => ({...f, name: e.target.value}))} />
                    </div>
                    <div>
                      <label className="label">CNPJ</label>
                      <input className="input" value={agencyForm.cnpj} onChange={e => setAgencyForm(f => ({...f, cnpj: e.target.value}))} />
                    </div>
                    <div>
                      <label className="label">E-mail</label>
                      <input className="input" value={agencyForm.email} onChange={e => setAgencyForm(f => ({...f, email: e.target.value}))} />
                    </div>
                    <div>
                      <label className="label">Telefone</label>
                      <input className="input" value={agencyForm.phone} onChange={e => setAgencyForm(f => ({...f, phone: e.target.value}))} />
                    </div>
                    <div className="col-span-2">
                      <label className="label">Website</label>
                      <input className="input" value={agencyForm.website} onChange={e => setAgencyForm(f => ({...f, website: e.target.value}))} />
                    </div>
                  </div>
                  <div>
                    <label className="label">Logo da agência</label>
                    <div className="border-2 border-dashed border-surface-700 rounded-xl p-6 text-center hover:border-brand-500/50 transition-colors cursor-pointer">
                      <Building2 size={24} className="mx-auto text-surface-600 mb-1" />
                      <p className="text-sm text-surface-500">Clique para fazer upload do logo</p>
                    </div>
                  </div>
                  <button className="btn-primary"><Check size={14} />Salvar dados</button>
                </div>
              </div>
            )}

            {/* White Label */}
            {activeTab === 'whitelabel' && (
              <div className="space-y-4">
                <div>
                  <h2 className="section-title">White Label</h2>
                  <p className="section-subtitle mt-1">Personalize a plataforma com a marca da sua agência</p>
                </div>
                <div className="card p-5 space-y-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium text-surface-200">Ativar White Label</div>
                      <div className="text-sm text-surface-500">Substitua a marca SocialPulse pela sua</div>
                    </div>
                    <Toggle val={wlForm.enabled} onChange={v => setWlForm(f => ({...f, enabled: v}))} />
                  </div>

                  {wlForm.enabled && (
                    <>
                      <div className="divider" />
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="label">Nome do app</label>
                          <input className="input" value={wlForm.appName} onChange={e => setWlForm(f => ({...f, appName: e.target.value}))} />
                        </div>
                        <div>
                          <label className="label">Cor primária</label>
                          <div className="flex gap-2">
                            <input type="color" className="h-10 w-14 rounded-lg border border-surface-700 bg-surface-800 cursor-pointer" value={wlForm.primaryColor} onChange={e => setWlForm(f => ({...f, primaryColor: e.target.value}))} />
                            <input className="input flex-1" value={wlForm.primaryColor} onChange={e => setWlForm(f => ({...f, primaryColor: e.target.value}))} />
                          </div>
                        </div>
                        <div>
                          <label className="label">Domínio personalizado</label>
                          <input className="input" placeholder="app.minhaagencia.com" value={wlForm.domain} onChange={e => setWlForm(f => ({...f, domain: e.target.value}))} />
                        </div>
                        <div>
                          <label className="label">URL do Logo</label>
                          <input className="input" placeholder="https://..." value={wlForm.logoUrl} onChange={e => setWlForm(f => ({...f, logoUrl: e.target.value}))} />
                        </div>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-surface-800 rounded-xl">
                        <div>
                          <div className="text-sm font-medium text-surface-200">Remover créditos "SocialPulse"</div>
                          <div className="text-xs text-surface-500">Remove toda referência à marca original</div>
                        </div>
                        <Toggle val={wlForm.removeCredits} onChange={v => setWlForm(f => ({...f, removeCredits: v}))} />
                      </div>
                    </>
                  )}
                  <button className="btn-primary"><Check size={14} />Salvar configurações</button>
                </div>
              </div>
            )}

            {/* Integrations */}
            {activeTab === 'integrations' && (
              <div className="space-y-4">
                <div>
                  <h2 className="section-title">Integrações</h2>
                  <p className="section-subtitle mt-1">Conecte ferramentas externas para ampliar seu fluxo</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {integrList.map(integr => (
                    <div key={integr.id} className="card p-4 flex items-center gap-4">
                      <div className="text-3xl">{integr.icon}</div>
                      <div className="flex-1 min-w-0">
                        <div className="font-medium text-surface-200">{integr.name}</div>
                        <div className="text-xs text-surface-500">{integr.desc}</div>
                      </div>
                      {integr.connected ? (
                        <div className="flex items-center gap-2">
                          <span className="badge-success badge"><Check size={10} />Ativo</span>
                          <button onClick={() => toggleIntegr(integr.id)} className="btn-ghost text-xs py-1 px-2 text-red-400">Remover</button>
                        </div>
                      ) : (
                        <button onClick={() => toggleIntegr(integr.id)} className="btn-secondary text-xs py-1.5 px-3">
                          <Plug size={12} />Conectar
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Security */}
            {activeTab === 'security' && (
              <div className="space-y-4">
                <div>
                  <h2 className="section-title">Segurança</h2>
                  <p className="section-subtitle mt-1">Configure autenticação e controle de acesso</p>
                </div>
                <div className="card p-5 space-y-4">
                  {[
                    { label: 'Autenticação de dois fatores (2FA)', desc: 'Adicione uma camada extra de segurança', val: true },
                    { label: 'Sessões simultâneas', desc: 'Permita login em múltiplos dispositivos', val: false },
                    { label: 'Notificação de novo login', desc: 'Receba alerta quando uma nova sessão for iniciada', val: true },
                    { label: 'Expiração automática de sessão', desc: 'Encerre sessões após 30 dias de inatividade', val: true },
                  ].map(item => (
                    <div key={item.label} className="flex items-center justify-between p-3 bg-surface-800 rounded-xl">
                      <div className="flex-1 min-w-0 mr-4">
                        <div className="text-sm font-medium text-surface-200">{item.label}</div>
                        <div className="text-xs text-surface-500">{item.desc}</div>
                      </div>
                      <Toggle val={item.val} onChange={() => {}} />
                    </div>
                  ))}
                  <div className="divider" />
                  <div>
                    <label className="label">Alterar senha</label>
                    <div className="space-y-2">
                      <input type="password" className="input" placeholder="Senha atual" />
                      <input type="password" className="input" placeholder="Nova senha" />
                      <input type="password" className="input" placeholder="Confirmar nova senha" />
                    </div>
                  </div>
                  <button className="btn-primary"><Shield size={14} />Atualizar segurança</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
