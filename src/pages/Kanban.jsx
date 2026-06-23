import React, { useState } from 'react';
import { Plus, MoreHorizontal, ChevronRight } from 'lucide-react';
import Header from '../components/Header';
import { useApp } from '../hooks/useApp';
import { networkIcons } from '../data/mockData';

const columns = [
  { id: 'idea', label: 'Ideia', color: 'text-surface-400', bg: 'bg-surface-800/50', border: 'border-surface-700' },
  { id: 'production', label: 'Em Produção', color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/30' },
  { id: 'design', label: 'Design', color: 'text-purple-400', bg: 'bg-purple-500/10', border: 'border-purple-500/30' },
  { id: 'revision', label: 'Revisão', color: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/30' },
  { id: 'approval', label: 'Aprovação', color: 'text-orange-400', bg: 'bg-orange-500/10', border: 'border-orange-500/30' },
  { id: 'scheduled', label: 'Agendado', color: 'text-brand-400', bg: 'bg-brand-500/10', border: 'border-brand-500/30' },
  { id: 'published', label: 'Publicado', color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/30' },
];

const colColors = {
  idea: 'bg-surface-600',
  production: 'bg-blue-500',
  design: 'bg-purple-500',
  revision: 'bg-amber-500',
  approval: 'bg-orange-500',
  scheduled: 'bg-brand-500',
  published: 'bg-emerald-500',
};

export default function Kanban() {
  const { posts, updatePost, clients } = useApp();
  const [draggedPost, setDraggedPost] = useState(null);
  const [filterClient, setFilterClient] = useState('all');

  const filteredPosts = posts.filter(p =>
    filterClient === 'all' || p.clientId === parseInt(filterClient)
  );

  const getColumnPosts = (colId) => filteredPosts.filter(p => p.kanban === colId);

  const handleDragStart = (post) => setDraggedPost(post);
  const handleDragOver = (e) => e.preventDefault();
  const handleDrop = (colId) => {
    if (draggedPost) {
      const statusMap = {
        idea: 'idea', production: 'draft', design: 'draft',
        revision: 'revision', approval: 'pending_approval',
        scheduled: 'scheduled', published: 'published',
      };
      updatePost(draggedPost.id, { kanban: colId, status: statusMap[colId] || draggedPost.status });
      setDraggedPost(null);
    }
  };

  return (
    <div className="flex-1 overflow-hidden flex flex-col">
      <Header title="Fluxo de Trabalho" subtitle="Kanban de produção de conteúdo" />
      <div className="p-4 flex items-center gap-3 border-b border-surface-800">
        <select className="input w-auto text-sm py-1.5" value={filterClient} onChange={e => setFilterClient(e.target.value)}>
          <option value="all">Todos os clientes</option>
          {clients.map(c => <option key={c.id} value={c.id}>{c.logo} {c.name}</option>)}
        </select>
        <div className="flex items-center gap-2 text-xs text-surface-500">
          {columns.map(col => (
            <span key={col.id} className="flex items-center gap-1">
              <div className={`w-2 h-2 rounded-full ${colColors[col.id]}`} />
              {col.label}: {getColumnPosts(col.id).length}
            </span>
          ))}
        </div>
      </div>
      <div className="flex-1 overflow-x-auto p-4">
        <div className="flex gap-3 h-full" style={{ minWidth: 'max-content' }}>
          {columns.map(col => {
            const colPosts = getColumnPosts(col.id);
            return (
              <div
                key={col.id}
                className="flex flex-col w-64 flex-shrink-0"
                onDragOver={handleDragOver}
                onDrop={() => handleDrop(col.id)}
              >
                <div className={`flex items-center justify-between px-3 py-2 rounded-t-xl border ${col.border} ${col.bg} mb-1`}>
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${colColors[col.id]}`} />
                    <span className={`text-sm font-semibold ${col.color}`}>{col.label}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="badge badge-neutral text-xs">{colPosts.length}</span>
                    <button className="btn-ghost p-1"><Plus size={13} /></button>
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto space-y-2 min-h-[200px] p-1 rounded-b-xl bg-surface-900/30 border border-t-0 border-surface-800">
                  {colPosts.map(post => {
                    const client = clients.find(c => c.id === post.clientId);
                    return (
                      <div
                        key={post.id}
                        draggable
                        onDragStart={() => handleDragStart(post)}
                        className="card p-3 cursor-grab active:cursor-grabbing hover:border-surface-600 transition-all hover:shadow-lg hover:shadow-black/20 group"
                      >
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <div className="text-sm font-medium text-surface-200 leading-snug line-clamp-2">{post.title}</div>
                          <button className="btn-ghost p-0.5 opacity-0 group-hover:opacity-100 flex-shrink-0"><MoreHorizontal size={14} /></button>
                        </div>
                        {client && (
                          <div className="flex items-center gap-2 mb-2">
                            <div className="w-4 h-4 rounded flex items-center justify-center text-sm" style={{ background: client.color + '22' }}>{client.logo}</div>
                            <span className="text-xs text-surface-400 truncate">{client.name}</span>
                          </div>
                        )}
                        <div className="flex items-center gap-1 flex-wrap">
                          <span className="text-sm">{networkIcons[post.network]}</span>
                          <span className="badge badge-neutral text-xs capitalize">{post.type}</span>
                          {post.scheduledAt && (
                            <span className="text-xs text-surface-500 ml-auto">{post.scheduledAt.split('T')[0]}</span>
                          )}
                        </div>
                        {post.createdBy && (
                          <div className="flex items-center gap-1.5 mt-2 pt-2 border-t border-surface-800">
                            <div className="w-4 h-4 rounded-full bg-brand-600/30 flex items-center justify-center text-[9px] font-bold text-brand-300">{post.createdBy[0]}</div>
                            <span className="text-xs text-surface-600">{post.createdBy.split(' ')[0]}</span>
                          </div>
                        )}
                      </div>
                    );
                  })}
                  {colPosts.length === 0 && (
                    <div className="flex items-center justify-center h-20 text-xs text-surface-700 border border-dashed border-surface-800 rounded-lg">
                      Arraste um card aqui
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
