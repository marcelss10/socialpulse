import React, { useState } from 'react';
import {
  DollarSign, TrendingUp, Users, FileText, CreditCard,
  CheckCircle2, AlertCircle, Clock, Plus, Download, Eye, X
} from 'lucide-react';
import Header from '../components/Header';
import { useApp } from '../hooks/useApp';
import { mockFinancial } from '../data/mockData';

const plans = [
  { id: 'basic', name: 'Básico', price: 890, features: ['2 redes sociais', '20 posts/mês', '1 usuário', 'Relatório básico'] },
  { id: 'intermediate', name: 'Intermediário', price: 1490, features: ['4 redes sociais', '40 posts/mês', '3 usuários', 'Relatório completo', 'Aprovação por link'] },
  { id: 'premium', name: 'Premium', price: 2500, features: ['Redes ilimitadas', 'Posts ilimitados', 'Usuários ilimitados', 'IA inclusa', 'White label', 'Suporte prioritário'] },
];

const invoices = [
  { id: 1, client: 'TechVision Ltda', plan: 'Premium', amount: 2500, status: 'paid', date: '2026-06-01', due: '2026-06-05' },
  { id: 2, client: 'Café Aroma', plan: 'Básico', amount: 890, status: 'paid', date: '2026-06-05', due: '2026-06-10' },
  { id: 3, client: 'Fit Studio', plan: 'Premium', amount: 2500, status: 'paid', date: '2026-06-10', due: '2026-06-15' },
  { id: 4, client: 'Moda Elegante', plan: 'Básico', amount: 890, status: 'overdue', date: '2026-06-15', due: '2026-06-22' },
  { id: 5, client: 'Construções Silva', plan: 'Intermediário', amount: 1490, status: 'pending', date: '2026-06-18', due: '2026-07-01' },
];

const statusCfg = {
  paid: { label: 'Pago', color: 'badge-success', icon: CheckCircle2 },
  pending: { label: 'Pendente', color: 'badge-warning', icon: Clock },
  overdue: { label: 'Vencido', color: 'badge-danger', icon: AlertCircle },
};

function NewContractModal({ onClose, clients }) {
  const [form, setForm] = useState({ clientId: '', plan: 'basic', startDate: '', paymentMethod: 'PIX' });
  const selectedPlan = plans.find(p => p.id === form.plan);

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-surface-900 border border-surface-700 rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-surface-800">
          <h2 className="text-lg font-display font-bold text-white">Novo Contrato</h2>
          <button onClick={onClose} className="btn-ghost p-1"><X size={18} /></button>
        </div>
        <div className="p-6 space-y-4">
          <div>
            <label className="label">Cliente</label>
            <select className="input" value={form.clientId} onChange={e => setForm(f => ({ ...f, clientId: e.target.value }))}>
              <option value="">Selecione o cliente...</option>
              {clients.map(c => <option key={c.id} value={c.id}>{c.logo} {c.name}</option>)}
            </select>
          </div>

          <div>
            <label className="label">Plano</label>
            <div className="space-y-2">
              {plans.map(plan => (
                <button
                  key={plan.id}
                  onClick={() => setForm(f => ({ ...f, plan: plan.id }))}
                  className={`w-full p-3 rounded-xl border text-left transition-colors ${form.plan === plan.id ? 'border-brand-500 bg-brand-600/10' : 'border-surface-700 hover:border-surface-600'}`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-surface-200">{plan.name}</span>
                    <span className="font-bold text-brand-400">R$ {plan.price.toLocaleString('pt-BR')}/mês</span>
                  </div>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {plan.features.slice(0, 3).map(f => (
                      <span key={f} className="text-[10px] text-surface-500">{f} ·</span>
                    ))}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label">Início do contrato</label>
              <input type="date" className="input" value={form.startDate} onChange={e => setForm(f => ({ ...f, startDate: e.target.value }))} />
            </div>
            <div>
              <label className="label">Forma de pagamento</label>
              <select className="input" value={form.paymentMethod} onChange={e => setForm(f => ({ ...f, paymentMethod: e.target.value }))}>
                <option>PIX</option>
                <option>Cartão</option>
                <option>Boleto</option>
                <option>Transferência</option>
              </select>
            </div>
          </div>

          {selectedPlan && (
            <div className="bg-brand-600/10 border border-brand-600/30 rounded-xl p-4">
              <div className="text-sm font-semibold text-brand-300 mb-2">Resumo do contrato</div>
              <div className="flex justify-between text-sm">
                <span className="text-surface-400">Plano {selectedPlan.name}</span>
                <span className="text-surface-200 font-medium">R$ {selectedPlan.price.toLocaleString('pt-BR')}/mês</span>
              </div>
              <div className="flex justify-between text-sm mt-1">
                <span className="text-surface-400">Valor anual</span>
                <span className="text-surface-200 font-medium">R$ {(selectedPlan.price * 12).toLocaleString('pt-BR')}</span>
              </div>
            </div>
          )}

          <div className="flex gap-3 pt-2">
            <button onClick={onClose} className="btn-secondary flex-1 justify-center">Cancelar</button>
            <button onClick={onClose} className="btn-primary flex-1 justify-center">
              <FileText size={14} />Gerar Contrato
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Financial() {
  const { clients } = useApp();
  const [activeTab, setActiveTab] = useState('overview');
  const [showModal, setShowModal] = useState(false);

  const totalMRR = mockFinancial.filter(f => f.status === 'active').reduce((sum, f) => sum + f.value, 0);
  const activeContracts = mockFinancial.filter(f => f.status === 'active').length;
  const pendingPayments = mockFinancial.filter(f => f.status === 'pending').length;
  const overdueAmount = invoices.filter(i => i.status === 'overdue').reduce((s, i) => s + i.amount, 0);

  return (
    <div className="flex-1 overflow-y-auto">
      <Header
        title="Financeiro"
        subtitle="Controle de contratos, planos e pagamentos"
        action={{ label: 'Novo Contrato', onClick: () => setShowModal(true) }}
      />
      <div className="p-6 space-y-6">
        {/* Metric cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: DollarSign, label: 'MRR', value: `R$ ${totalMRR.toLocaleString('pt-BR')}`, sub: 'Receita recorrente mensal', color: 'text-brand-400', bg: 'bg-brand-500/10' },
            { icon: Users, label: 'Contratos Ativos', value: activeContracts, sub: `de ${mockFinancial.length} total`, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
            { icon: Clock, label: 'Pagamentos Pendentes', value: pendingPayments, sub: 'aguardando confirmação', color: 'text-amber-400', bg: 'bg-amber-500/10' },
            { icon: AlertCircle, label: 'Valor Vencido', value: `R$ ${overdueAmount.toLocaleString('pt-BR')}`, sub: 'requer ação imediata', color: 'text-red-400', bg: 'bg-red-500/10' },
          ].map(({ icon: Icon, label, value, sub, color, bg }) => (
            <div key={label} className={`card p-5 border-l-4 ${color.replace('text-', 'border-')}`}>
              <div className={`w-9 h-9 rounded-lg ${bg} flex items-center justify-center mb-3`}>
                <Icon size={18} className={color} />
              </div>
              <div className="text-2xl font-display font-bold text-white">{value}</div>
              <div className="text-sm text-surface-400 mt-0.5">{label}</div>
              <div className="text-xs text-surface-600 mt-0.5">{sub}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-2">
          {[
            { v: 'overview', l: 'Clientes e Planos' },
            { v: 'invoices', l: 'Faturas' },
            { v: 'plans', l: 'Planos Disponíveis' },
          ].map(({ v, l }) => (
            <button key={v} onClick={() => setActiveTab(v)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === v ? 'bg-brand-600 text-white' : 'bg-surface-800 text-surface-400 hover:text-surface-200'}`}>
              {l}
            </button>
          ))}
        </div>

        {/* Overview */}
        {activeTab === 'overview' && (
          <div className="card divide-y divide-surface-800">
            <div className="grid grid-cols-5 gap-4 px-5 py-3 text-xs font-semibold text-surface-500 uppercase tracking-wider">
              <div className="col-span-2">Cliente</div>
              <div>Plano</div>
              <div>Valor</div>
              <div>Próximo venc.</div>
            </div>
            {mockFinancial.map(f => {
              const client = clients.find(c => c.id === f.clientId);
              return (
                <div key={f.id} className="grid grid-cols-5 gap-4 px-5 py-4 hover:bg-surface-800/30 transition-colors items-center">
                  <div className="col-span-2 flex items-center gap-3">
                    <div className="text-xl">{client?.logo}</div>
                    <div>
                      <div className="font-medium text-surface-200">{client?.name}</div>
                      <span className={`badge text-xs ${f.status === 'active' ? 'badge-success' : 'badge-warning'}`}>
                        {f.status === 'active' ? 'Ativo' : 'Pendente'}
                      </span>
                    </div>
                  </div>
                  <div className="text-sm text-surface-300">{f.plan}</div>
                  <div className="font-semibold text-surface-100">R$ {f.value.toLocaleString('pt-BR')}</div>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm text-surface-300">{f.nextDue}</div>
                      <div className="text-xs text-surface-500">{f.paymentMethod}</div>
                    </div>
                    <button className="btn-ghost p-1.5 text-xs opacity-0 group-hover:opacity-100">
                      <Eye size={14} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Invoices */}
        {activeTab === 'invoices' && (
          <div className="card">
            <div className="flex items-center justify-between p-5 border-b border-surface-800">
              <h3 className="section-title">Faturas</h3>
              <button className="btn-secondary text-sm">
                <Download size={14} />Exportar
              </button>
            </div>
            <div className="divide-y divide-surface-800">
              {invoices.map(inv => {
                const cfg = statusCfg[inv.status];
                const StatusIcon = cfg.icon;
                return (
                  <div key={inv.id} className="flex items-center gap-4 px-5 py-4 hover:bg-surface-800/30 transition-colors">
                    <div className="w-9 h-9 rounded-lg bg-surface-800 flex items-center justify-center flex-shrink-0">
                      <FileText size={16} className="text-surface-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-surface-200">{inv.client}</div>
                      <div className="text-xs text-surface-500">Emitida {inv.date} · Vence {inv.due}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-surface-100">R$ {inv.amount.toLocaleString('pt-BR')}</div>
                      <div className="text-xs text-surface-500">{inv.plan}</div>
                    </div>
                    <span className={`badge ${cfg.color} flex items-center gap-1`}>
                      <StatusIcon size={10} />{cfg.label}
                    </span>
                    <div className="flex gap-1">
                      <button className="btn-ghost p-1.5" title="Visualizar"><Eye size={14} /></button>
                      <button className="btn-ghost p-1.5" title="Baixar"><Download size={14} /></button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Plans */}
        {activeTab === 'plans' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {plans.map((plan, idx) => (
              <div key={plan.id} className={`card p-6 relative ${idx === 2 ? 'border-brand-500/50 bg-brand-600/5' : ''}`}>
                {idx === 2 && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="badge-brand badge px-3 py-1">Mais popular</span>
                  </div>
                )}
                <div className="text-lg font-display font-bold text-white mb-1">{plan.name}</div>
                <div className="text-3xl font-display font-bold text-brand-400 mb-4">
                  R$ {plan.price.toLocaleString('pt-BR')}
                  <span className="text-base font-normal text-surface-500">/mês</span>
                </div>
                <div className="space-y-2 mb-6">
                  {plan.features.map(f => (
                    <div key={f} className="flex items-center gap-2 text-sm text-surface-300">
                      <CheckCircle2 size={14} className="text-emerald-400 flex-shrink-0" />
                      {f}
                    </div>
                  ))}
                </div>
                <button className={`w-full justify-center ${idx === 2 ? 'btn-primary' : 'btn-secondary'}`}
                  onClick={() => setShowModal(true)}>
                  <Plus size={14} />Contratar
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {showModal && <NewContractModal onClose={() => setShowModal(false)} clients={clients} />}
    </div>
  );
}
