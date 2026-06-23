import React, { useState } from 'react';
import { Check, X, MessageSquare, RefreshCw, Link, Phone, Clock, Eye } from 'lucide-react';
import Header from '../components/Header';
import { useApp } from '../hooks/useApp';
import { networkIcons } from '../data/mockData';

function ApprovalCard({ post, onApprove, onReject, onRequestChanges }) {
  const [comment, setComment] = useState('');
  const [showComment, setShowComment] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [feedbackHistory] = useState([
    { user: 'Bruno Costa', text: 'Imagem ficou excelente!', time: '2h atrás' },
  ]);

  return (
    <div className="card p-5 space-y-4">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="text-2xl">{networkIcons[post.network]}</div>
          <div>
            <h3 className="font-semibold text-surface-100">{post.title}</h3>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-sm text-surface-400">{post.client}</span>
              <span className="badge-neutral badge capitalize">{post.type}</span>
              <span className="badge-neutral badge capitalize">{post.network}</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1.5 text-amber-400 flex-shrink-0">
          <Clock size={14} />
          <span className="text-xs">Pendente</span>
        </div>
      </div>

      <div className="bg-surface-800 rounded-lg p-3">
        <p className="text-sm text-surface-300 leading-relaxed">{post.caption}</p>
      </div>

      {/* Media preview placeholder */}
      <div className="aspect-video bg-surface-800 rounded-lg flex items-center justify-center">
        <div className="text-center text-surface-600">
          <Eye size={24} className="mx-auto mb-1" />
          <div className="text-xs">Preview da mídia</div>
        </div>
      </div>

      {/* Feedback history */}
      {feedbackHistory.length > 0 && (
        <div className="space-y-2">
          <div className="text-xs font-semibold text-surface-500 uppercase tracking-wider">Histórico</div>
          {feedbackHistory.map((f, i) => (
            <div key={i} className="flex gap-2 text-xs">
              <div className="w-5 h-5 rounded-full bg-brand-600 flex items-center justify-center text-[10px] font-bold text-white flex-shrink-0">{f.user[0]}</div>
              <div>
                <span className="text-surface-300">{f.user}: </span>
                <span className="text-surface-400">{f.text}</span>
                <span className="text-surface-600 ml-1">{f.time}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {showComment && (
        <div className="space-y-2">
          <textarea className="input resize-none text-sm" rows={3} placeholder="Escreva seu feedback..." value={feedback} onChange={e => setFeedback(e.target.value)} />
          <div className="flex gap-2">
            <button onClick={() => { onRequestChanges(post.id, feedback); setShowComment(false); setFeedback(''); }} className="btn-secondary text-xs flex-1 justify-center">
              Solicitar Alterações
            </button>
            <button onClick={() => setShowComment(false)} className="btn-ghost text-xs">Cancelar</button>
          </div>
        </div>
      )}

      <div className="flex items-center gap-2 pt-2 border-t border-surface-800">
        <button onClick={() => onApprove(post.id)} className="btn-success flex-1 justify-center">
          <Check size={15} />Aprovar
        </button>
        <button onClick={() => setShowComment(!showComment)} className="btn-secondary justify-center px-3" title="Solicitar alterações">
          <RefreshCw size={15} />
        </button>
        <button onClick={() => onReject(post.id)} className="btn-danger justify-center px-3" title="Reprovar">
          <X size={15} />
        </button>
      </div>

      <div className="flex gap-2">
        <button className="btn-ghost text-xs flex-1 justify-center">
          <Link size={12} />Link de aprovação
        </button>
        <button className="btn-ghost text-xs flex-1 justify-center">
          <Phone size={12} />WhatsApp
        </button>
      </div>
    </div>
  );
}

export default function Approvals() {
  const { posts, approvePost, rejectPost, updatePost } = useApp();
  const [filter, setFilter] = useState('pending_approval');

  const pending = posts.filter(p => p.status === filter);

  const handleRequestChanges = (id, feedback) => {
    updatePost(id, { status: 'revision', feedback });
  };

  return (
    <div className="flex-1 overflow-y-auto">
      <Header title="Aprovações" subtitle={`${posts.filter(p => p.status === 'pending_approval').length} aguardando aprovação`} />
      <div className="p-6">
        <div className="flex gap-2 mb-6 flex-wrap">
          {[
            { v: 'pending_approval', l: 'Pendentes', color: 'warning' },
            { v: 'revision', l: 'Em Revisão', color: 'info' },
            { v: 'scheduled', l: 'Aprovados', color: 'success' },
            { v: 'rejected', l: 'Reprovados', color: 'danger' },
          ].map(({ v, l, color }) => (
            <button key={v} onClick={() => setFilter(v)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors border ${filter === v ? 'bg-brand-600 border-brand-600 text-white' : 'border-surface-700 text-surface-400 hover:border-surface-600'}`}>
              {l}
              <span className="ml-2 opacity-60">{posts.filter(p => p.status === v).length}</span>
            </button>
          ))}
        </div>

        {pending.length === 0 ? (
          <div className="card p-12 text-center text-surface-500">
            <Check size={40} className="mx-auto mb-3 opacity-30" />
            <p>Nenhum post neste status</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {pending.map(post => (
              <ApprovalCard
                key={post.id}
                post={post}
                onApprove={approvePost}
                onReject={rejectPost}
                onRequestChanges={handleRequestChanges}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
