import React, { useState } from 'react';
import {
  Bell, CheckCircle2, XCircle, MessageSquare, Clock,
  Mail, Phone, Smartphone, Check, Trash2, Filter
} from 'lucide-react';
import Header from '../components/Header';
import { useApp } from '../hooks/useApp';

const allNotifications = [
  { id: 1, type: 'approval', message: 'Café Aroma aguarda aprovação do post "Promoção de Inverno"', detail: 'Bruno Costa solicitou aprovação via sistema', time: '5 min atrás', read: false, urgent: true, channel: 'push' },
  { id: 2, type: 'published', message: 'Post "Treino do dia" publicado com sucesso no TikTok', detail: 'Publicação automática realizada às 07:00', time: '2 horas atrás', read: false, urgent: false, channel: 'push' },
  { id: 3, type: 'comment', message: 'Bruno Costa comentou no post "Case de Sucesso"', detail: '"Ficou excelente! Pode agendar."', time: '3 horas atrás', read: true, urgent: false, channel: 'email' },
  { id: 4, type: 'error', message: 'Erro ao publicar post da Moda Elegante no Instagram', detail: 'Token de acesso expirado. Reconecte a conta.', time: '5 horas atrás', read: false, urgent: true, channel: 'email' },
  { id: 5, type: 'approval', message: 'TechVision Ltda enviou novo post para aprovação', detail: '"Lançamento do novo produto" precisa de revisão', time: '1 dia atrás', read: true, urgent: false, channel: 'whatsapp' },
  { id: 6, type: 'published', message: 'Post da Construções Silva publicado no Facebook', detail: '"Obra concluída" — 20/06 às 08:00', time: '2 dias atrás', read: true, urgent: false, channel: 'push' },
  { id: 7, type: 'comment', message: 'Diana Ramos solicitou alteração no post "Reel Fitness"', detail: '"Precisa trocar a música de fundo"', time: '2 dias atrás', read: true, urgent: false, channel: 'push' },
  { id: 8, type: 'error', message: 'Agendamento do post "Nova coleção outono" falhou', detail: 'Horário no passado. Por favor, reagende.', time: '3 dias atrás', read: true, urgent: false, channel: 'email' },
];

const typeConfig = {
  approval: { icon: Clock, color: 'text-amber-400', bg: 'bg-amber-400/10', label: 'Aprovação' },
  published: { icon: CheckCircle2, color: 'text-emerald-400', bg: 'bg-emerald-400/10', label: 'Publicação' },
  comment: { icon: MessageSquare, color: 'text-blue-400', bg: 'bg-blue-400/10', label: 'Comentário' },
  error: { icon: XCircle, color: 'text-red-400', bg: 'bg-red-400/10', label: 'Erro' },
};

const channelIcon = {
  email: <Mail size={11} />,
  whatsapp: <Phone size={11} />,
  push: <Smartphone size={11} />,
};

export default function Notifications() {
  const { notifications: ctxNotifications, markNotificationRead } = useApp();
  const [notifications, setNotifications] = useState(allNotifications);
  const [filter, setFilter] = useState('all');
  const [activeSettings, setActiveSettings] = useState(false);

  const [notifSettings, setNotifSettings] = useState({
    approval_push: true, approval_email: true, approval_whatsapp: true,
    published_push: true, published_email: false, published_whatsapp: false,
    error_push: true, error_email: true, error_whatsapp: false,
    comment_push: true, comment_email: false, comment_whatsapp: false,
  });

  const filtered = notifications.filter(n => {
    if (filter === 'unread') return !n.read;
    if (filter === 'urgent') return n.urgent;
    if (['approval', 'published', 'comment', 'error'].includes(filter)) return n.type === filter;
    return true;
  });

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const markOneRead = (id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
    markNotificationRead(id);
  };

  const deleteOne = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const unread = notifications.filter(n => !n.read).length;

  const Toggle = ({ val, onChange }) => (
    <button
      onClick={() => onChange(!val)}
      className={`relative w-9 h-5 rounded-full transition-colors ${val ? 'bg-brand-500' : 'bg-surface-700'}`}
    >
      <div className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform ${val ? 'translate-x-4' : ''}`} />
    </button>
  );

  return (
    <div className="flex-1 overflow-y-auto">
      <Header title="Notificações" subtitle={unread > 0 ? `${unread} não lidas` : 'Tudo em dia'} />
      <div className="p-6 space-y-4">
        {/* Controls */}
        <div className="flex flex-wrap items-center gap-3 justify-between">
          <div className="flex gap-1 flex-wrap">
            {[
              { v: 'all', l: 'Todas' },
              { v: 'unread', l: `Não lidas (${unread})` },
              { v: 'urgent', l: 'Urgentes' },
              { v: 'approval', l: 'Aprovações' },
              { v: 'error', l: 'Erros' },
            ].map(({ v, l }) => (
              <button
                key={v}
                onClick={() => setFilter(v)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors border ${
                  filter === v
                    ? 'bg-brand-600 border-brand-600 text-white'
                    : 'border-surface-700 text-surface-400 hover:border-surface-600'
                }`}
              >
                {l}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            {unread > 0 && (
              <button onClick={markAllRead} className="btn-secondary text-sm">
                <Check size={14} />Marcar todas como lidas
              </button>
            )}
            <button
              onClick={() => setActiveSettings(!activeSettings)}
              className={`btn-secondary text-sm ${activeSettings ? 'bg-brand-600/20 border-brand-500 text-brand-300' : ''}`}
            >
              <Filter size={14} />Configurar
            </button>
          </div>
        </div>

        {/* Settings panel */}
        {activeSettings && (
          <div className="card p-5">
            <h3 className="section-title mb-4">Configurações de Notificação</h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-surface-800">
                    <th className="text-left pb-3 text-xs font-semibold text-surface-500 uppercase tracking-wider">Evento</th>
                    <th className="text-center pb-3 text-xs font-semibold text-surface-500 uppercase tracking-wider">
                      <div className="flex items-center justify-center gap-1"><Smartphone size={12} />Push</div>
                    </th>
                    <th className="text-center pb-3 text-xs font-semibold text-surface-500 uppercase tracking-wider">
                      <div className="flex items-center justify-center gap-1"><Mail size={12} />E-mail</div>
                    </th>
                    <th className="text-center pb-3 text-xs font-semibold text-surface-500 uppercase tracking-wider">
                      <div className="flex items-center justify-center gap-1"><Phone size={12} />WhatsApp</div>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-800">
                  {[
                    { key: 'approval', label: 'Aprovação pendente' },
                    { key: 'published', label: 'Post publicado' },
                    { key: 'error', label: 'Erro na publicação' },
                    { key: 'comment', label: 'Comentários da equipe' },
                  ].map(({ key, label }) => (
                    <tr key={key}>
                      <td className="py-3 text-sm text-surface-300">{label}</td>
                      {['push', 'email', 'whatsapp'].map(channel => (
                        <td key={channel} className="py-3 text-center">
                          <div className="flex justify-center">
                            <Toggle
                              val={notifSettings[`${key}_${channel}`]}
                              onChange={v => setNotifSettings(s => ({ ...s, [`${key}_${channel}`]: v }))}
                            />
                          </div>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Notification list */}
        <div className="card divide-y divide-surface-800">
          {filtered.length === 0 ? (
            <div className="text-center py-12 text-surface-500">
              <Bell size={32} className="mx-auto mb-2 opacity-30" />
              <p className="text-sm">Nenhuma notificação encontrada</p>
            </div>
          ) : (
            filtered.map(n => {
              const cfg = typeConfig[n.type];
              const Icon = cfg.icon;
              return (
                <div
                  key={n.id}
                  className={`flex items-start gap-4 p-4 hover:bg-surface-800/30 transition-colors group ${!n.read ? 'bg-surface-800/20' : ''}`}
                >
                  {/* Unread dot */}
                  <div className="flex-shrink-0 mt-1 relative">
                    <div className={`w-9 h-9 rounded-xl ${cfg.bg} flex items-center justify-center`}>
                      <Icon size={18} className={cfg.color} />
                    </div>
                    {!n.read && (
                      <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-brand-500 rounded-full border-2 border-surface-900" />
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className={`text-sm leading-snug ${n.read ? 'text-surface-300' : 'text-surface-100 font-medium'}`}>
                      {n.message}
                    </div>
                    {n.detail && (
                      <div className="text-xs text-surface-500 mt-0.5 truncate">{n.detail}</div>
                    )}
                    <div className="flex items-center gap-3 mt-1.5">
                      <span className="text-xs text-surface-600">{n.time}</span>
                      <span className={`badge text-[10px] ${cfg.bg} ${cfg.color} border-0`}>{cfg.label}</span>
                      <span className="flex items-center gap-0.5 text-[10px] text-surface-600">
                        {channelIcon[n.channel]}{n.channel}
                      </span>
                      {n.urgent && <span className="badge badge-danger text-[10px]">Urgente</span>}
                    </div>
                  </div>

                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
                    {!n.read && (
                      <button onClick={() => markOneRead(n.id)} className="btn-ghost p-1.5" title="Marcar como lida">
                        <Check size={14} className="text-emerald-400" />
                      </button>
                    )}
                    <button onClick={() => deleteOne(n.id)} className="btn-ghost p-1.5" title="Excluir">
                      <Trash2 size={14} className="text-red-400" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
