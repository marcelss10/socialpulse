import React, { useState } from 'react';
import { Send, CheckCircle2, XCircle, AlertCircle, Clock, Zap, Hand } from 'lucide-react';
import Header from '../components/Header';
import { useApp } from '../hooks/useApp';
import { networkIcons, statusConfig } from '../data/mockData';

const networkStatus = {
  instagram: { connected: true, username: '@techvision_br' },
  facebook: { connected: true, username: 'TechVision Ltda' },
  linkedin: { connected: true, username: 'TechVision' },
  tiktok: { connected: false, username: null },
  pinterest: { connected: false, username: null },
  youtube: { connected: true, username: 'TechVision Channel' },
};

export default function Publishing() {
  const { posts, updatePost } = useApp();
  const [publishing, setPublishing] = useState(null);
  const [filter, setFilter] = useState('all');

  const readyPosts = posts.filter(p => {
    if (filter === 'scheduled') return p.status === 'scheduled';
    if (filter === 'published') return p.status === 'published';
    return p.status === 'scheduled' || p.status === 'published';
  });

  const handleManualPublish = (postId) => {
    setPublishing(postId);
    setTimeout(() => {
      updatePost(postId, { status: 'published' });
      setPublishing(null);
    }, 1500);
  };

  return (
    <div className="flex-1 overflow-y-auto">
      <Header title="Publicação" subtitle="Gerencie a publicação nas redes sociais" />
      <div className="p-6 space-y-6">
        {/* Connected Networks */}
        <div className="card p-5">
          <h3 className="section-title mb-4">Redes Conectadas</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {Object.entries(networkStatus).map(([network, info]) => (
              <div key={network} className={`p-3 rounded-xl border text-center transition-colors ${info.connected ? 'border-emerald-500/30 bg-emerald-500/10' : 'border-surface-700 bg-surface-800'}`}>
                <div className="text-2xl mb-1">{networkIcons[network]}</div>
                <div className="text-xs font-medium capitalize text-surface-200">{network}</div>
                {info.connected ? (
                  <>
                    <div className="flex items-center justify-center gap-1 mt-1">
                      <CheckCircle2 size={10} className="text-emerald-400" />
                      <span className="text-[10px] text-emerald-400">Conectado</span>
                    </div>
                    <div className="text-[10px] text-surface-500 mt-0.5 truncate">{info.username}</div>
                  </>
                ) : (
                  <button className="mt-1 text-[10px] text-brand-400 hover:text-brand-300 underline">Conectar</button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Posts */}
        <div className="card">
          <div className="flex items-center gap-3 p-5 border-b border-surface-800">
            <h3 className="section-title flex-1">Posts para Publicação</h3>
            <div className="flex gap-1 bg-surface-800 rounded-lg p-1">
              {[{v:'all',l:'Todos'},{v:'scheduled',l:'Agendados'},{v:'published',l:'Publicados'}].map(({v,l}) => (
                <button key={v} onClick={() => setFilter(v)}
                  className={`px-3 py-1 rounded text-sm font-medium transition-colors ${filter === v ? 'bg-brand-600 text-white' : 'text-surface-400 hover:text-surface-200'}`}>
                  {l}
                </button>
              ))}
            </div>
          </div>
          <div className="divide-y divide-surface-800">
            {readyPosts.map(post => (
              <div key={post.id} className="flex items-center gap-4 p-4 hover:bg-surface-800/30 transition-colors">
                <div className="text-2xl flex-shrink-0">{networkIcons[post.network]}</div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-surface-200 truncate">{post.title}</div>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-sm text-surface-500">{post.client}</span>
                    {post.scheduledAt && (
                      <>
                        <span className="text-surface-700">·</span>
                        <Clock size={12} className="text-surface-500" />
                        <span className="text-xs text-surface-500">{post.scheduledAt.replace('T', ' ')}</span>
                      </>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className={`badge ${statusConfig[post.status]?.color}`}>{statusConfig[post.status]?.label}</span>
                  {post.status === 'scheduled' && (
                    <div className="flex gap-1">
                      <button title="Publicação automática" className="btn-ghost p-1.5 text-xs text-emerald-400">
                        <Zap size={14} />
                      </button>
                      <button
                        onClick={() => handleManualPublish(post.id)}
                        disabled={publishing === post.id}
                        title="Publicar manualmente"
                        className="btn-primary text-xs py-1.5 px-3 disabled:opacity-50"
                      >
                        {publishing === post.id ? (
                          <span className="flex items-center gap-1"><AlertCircle size={12} />Publicando...</span>
                        ) : (
                          <span className="flex items-center gap-1"><Hand size={12} />Publicar</span>
                        )}
                      </button>
                    </div>
                  )}
                  {post.status === 'published' && (
                    <CheckCircle2 size={16} className="text-emerald-400" />
                  )}
                </div>
              </div>
            ))}
            {readyPosts.length === 0 && (
              <div className="text-center py-12 text-surface-500">
                <Send size={32} className="mx-auto mb-2 opacity-30" />
                <p className="text-sm">Nenhum post encontrado</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
