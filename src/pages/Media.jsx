import React, { useState } from 'react';
import { Image, Video, Folder, Upload, Search, Grid, List, Trash2, Download, Clock } from 'lucide-react';
import Header from '../components/Header';
import { useApp } from '../hooks/useApp';

const mockMedia = [
  { id: 1, name: 'banner-summer.jpg', type: 'image', size: '2.4 MB', clientId: 1, folder: 'Campanhas', uses: 3, createdAt: '2026-06-20' },
  { id: 2, name: 'logo-techvision.png', type: 'image', size: '450 KB', clientId: 1, folder: 'Logos', uses: 12, createdAt: '2026-05-10' },
  { id: 3, name: 'promo-cafe.mp4', type: 'video', size: '18.2 MB', clientId: 2, folder: 'Vídeos', uses: 1, createdAt: '2026-06-18' },
  { id: 4, name: 'treino-cover.jpg', type: 'image', size: '1.8 MB', clientId: 3, folder: 'Posts', uses: 5, createdAt: '2026-06-15' },
  { id: 5, name: 'logo-cafe.png', type: 'image', size: '380 KB', clientId: 2, folder: 'Logos', uses: 8, createdAt: '2026-04-20' },
  { id: 6, name: 'story-moda.jpg', type: 'image', size: '900 KB', clientId: 4, folder: 'Stories', uses: 2, createdAt: '2026-06-19' },
  { id: 7, name: 'reel-fitness.mp4', type: 'video', size: '45.1 MB', clientId: 3, folder: 'Reels', uses: 4, createdAt: '2026-06-17' },
  { id: 8, name: 'construcao-obra.jpg', type: 'image', size: '3.2 MB', clientId: 5, folder: 'Portfólio', uses: 1, createdAt: '2026-06-21' },
];

const bgColors = ['bg-brand-600/20', 'bg-emerald-600/20', 'bg-amber-600/20', 'bg-pink-600/20', 'bg-purple-600/20'];

export default function Media() {
  const { clients } = useApp();
  const [search, setSearch] = useState('');
  const [filterClient, setFilterClient] = useState('all');
  const [filterType, setFilterType] = useState('all');
  const [viewMode, setViewMode] = useState('grid');
  const [selected, setSelected] = useState([]);

  const filtered = mockMedia.filter(m => {
    if (filterClient !== 'all' && m.clientId !== parseInt(filterClient)) return false;
    if (filterType !== 'all' && m.type !== filterType) return false;
    if (search && !m.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const toggleSelect = (id) => {
    setSelected(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id]);
  };

  const getClient = (id) => clients.find(c => c.id === id);

  const folders = [...new Set(mockMedia.map(m => m.folder))];

  return (
    <div className="flex-1 overflow-y-auto">
      <Header title="Biblioteca de Mídia" subtitle={`${mockMedia.length} arquivos`} action={{ label: 'Upload', onClick: () => {} }} />
      <div className="p-6 space-y-4">
        {/* Upload area */}
        <div className="border-2 border-dashed border-surface-700 rounded-xl p-6 text-center hover:border-brand-500/50 transition-colors cursor-pointer">
          <Upload size={24} className="mx-auto text-surface-600 mb-2" />
          <p className="text-sm text-surface-400">Arraste arquivos aqui ou <span className="text-brand-400 hover:text-brand-300 cursor-pointer">clique para fazer upload</span></p>
          <p className="text-xs text-surface-600 mt-1">PNG, JPG, MP4, MOV, GIF até 100MB por arquivo</p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-500" />
            <input className="input pl-9 w-52 text-sm py-1.5" placeholder="Buscar arquivos..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <select className="input w-auto text-sm py-1.5" value={filterClient} onChange={e => setFilterClient(e.target.value)}>
            <option value="all">Todos clientes</option>
            {clients.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          <select className="input w-auto text-sm py-1.5" value={filterType} onChange={e => setFilterType(e.target.value)}>
            <option value="all">Todos tipos</option>
            <option value="image">Imagens</option>
            <option value="video">Vídeos</option>
          </select>
          <div className="ml-auto flex gap-1 bg-surface-800 rounded-lg p-1">
            <button onClick={() => setViewMode('grid')} className={`p-1.5 rounded transition-colors ${viewMode === 'grid' ? 'bg-brand-600 text-white' : 'text-surface-400'}`}><Grid size={14} /></button>
            <button onClick={() => setViewMode('list')} className={`p-1.5 rounded transition-colors ${viewMode === 'list' ? 'bg-brand-600 text-white' : 'text-surface-400'}`}><List size={14} /></button>
          </div>
        </div>

        {/* Folders */}
        <div>
          <div className="text-xs font-semibold text-surface-500 uppercase tracking-wider mb-2">Pastas</div>
          <div className="flex gap-2 flex-wrap">
            {folders.map(f => (
              <button key={f} className="flex items-center gap-2 px-3 py-2 rounded-lg bg-surface-800 hover:bg-surface-700 text-sm text-surface-300 transition-colors border border-surface-700">
                <Folder size={14} className="text-brand-400" />{f}
                <span className="text-xs text-surface-500">{mockMedia.filter(m => m.folder === f).length}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Files */}
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
            {filtered.map((m, i) => {
              const client = getClient(m.clientId);
              const isSelected = selected.includes(m.id);
              return (
                <div key={m.id} onClick={() => toggleSelect(m.id)}
                  className={`card cursor-pointer group relative overflow-hidden transition-all ${isSelected ? 'ring-2 ring-brand-500' : 'hover:border-surface-700'}`}>
                  <div className={`aspect-square ${bgColors[i % bgColors.length]} flex items-center justify-center`}>
                    {m.type === 'video' ? <Video size={28} className="text-surface-400" /> : <Image size={28} className="text-surface-400" />}
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                      <button className="p-1.5 bg-surface-900/80 rounded-lg" onClick={e => { e.stopPropagation(); }}><Download size={14} className="text-surface-200" /></button>
                      <button className="p-1.5 bg-surface-900/80 rounded-lg" onClick={e => { e.stopPropagation(); }}><Trash2 size={14} className="text-red-400" /></button>
                    </div>
                  </div>
                  <div className="p-2">
                    <div className="text-xs font-medium text-surface-300 truncate">{m.name}</div>
                    <div className="flex items-center justify-between mt-1">
                      <span className="text-[10px] text-surface-500">{m.size}</span>
                      {client && <span className="text-[10px] text-surface-600">{client.logo}</span>}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="card divide-y divide-surface-800">
            {filtered.map(m => {
              const client = getClient(m.clientId);
              return (
                <div key={m.id} className="flex items-center gap-4 p-3 hover:bg-surface-800/50 transition-colors group">
                  <div className="w-10 h-10 rounded-lg bg-surface-800 flex items-center justify-center flex-shrink-0">
                    {m.type === 'video' ? <Video size={16} className="text-surface-400" /> : <Image size={16} className="text-surface-400" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-surface-200 truncate">{m.name}</div>
                    <div className="text-xs text-surface-500">{m.folder} · {client?.name}</div>
                  </div>
                  <div className="hidden md:flex items-center gap-4 text-xs text-surface-500">
                    <span>{m.size}</span>
                    <span className="flex items-center gap-1"><Clock size={11} />{m.createdAt}</span>
                    <span>{m.uses} uso(s)</span>
                  </div>
                  <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="btn-ghost p-1.5"><Download size={14} /></button>
                    <button className="btn-ghost p-1.5"><Trash2 size={14} className="text-red-400" /></button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
