import React, { useState } from 'react';
import { Image, Video, Grid, Film, Layers, Upload, Hash, FileText, Eye, Wand2, Plus, X, Check } from 'lucide-react';
import Header from '../components/Header';
import { useApp } from '../hooks/useApp';
import { networkIcons, mockHashtags, mockTemplates } from '../data/mockData';

const postTypes = [
  { id: 'image', icon: Image, label: 'Imagem' },
  { id: 'carousel', icon: Grid, label: 'Carrossel' },
  { id: 'video', icon: Video, label: 'Vídeo' },
  { id: 'reel', icon: Film, label: 'Reel' },
  { id: 'story', icon: Layers, label: 'Story' },
];

const networks = ['instagram', 'facebook', 'linkedin', 'tiktok', 'pinterest', 'youtube'];

function PreviewCard({ network, caption, type }) {
  const networkStyles = {
    instagram: 'bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500',
    facebook: 'bg-blue-600',
    linkedin: 'bg-blue-700',
    tiktok: 'bg-black',
    pinterest: 'bg-red-600',
    youtube: 'bg-red-600',
  };
  return (
    <div className="card p-4">
      <div className="flex items-center gap-2 mb-3">
        <div className={`w-6 h-6 rounded-full ${networkStyles[network]} flex items-center justify-center text-xs`}>{networkIcons[network]}</div>
        <span className="text-sm font-medium capitalize text-surface-200">{network}</span>
        <span className="badge-neutral badge capitalize ml-auto">{type}</span>
      </div>
      <div className="aspect-square bg-surface-800 rounded-lg flex items-center justify-center mb-3">
        <div className="text-center text-surface-600">
          <Image size={32} className="mx-auto mb-2" />
          <div className="text-xs">Preview da mídia</div>
        </div>
      </div>
      <div className="text-xs text-surface-400 line-clamp-3">{caption || 'Sua legenda aparecerá aqui...'}</div>
    </div>
  );
}

export default function Content() {
  const { clients, addPost, hashtags, templates } = useApp();
  const [form, setForm] = useState({
    title: '', caption: '', type: 'image', networks: ['instagram'],
    clientId: '', status: 'draft'
  });
  const [activeTab, setActiveTab] = useState('editor');
  const [saved, setSaved] = useState(false);

  const toggleNetwork = (n) => {
    setForm(f => ({
      ...f,
      networks: f.networks.includes(n) ? f.networks.filter(x => x !== n) : [...f.networks, n]
    }));
  };

  const addHashtag = (tag) => {
    setForm(f => ({ ...f, caption: f.caption + ' ' + tag }));
  };

  const useTemplate = (t) => {
    setForm(f => ({ ...f, caption: t.caption }));
  };

  const handleSave = (status) => {
    if (!form.title || !form.clientId) return;
    const client = clients.find(c => c.id === parseInt(form.clientId));
    form.networks.forEach(network => {
      addPost({
        ...form,
        clientId: parseInt(form.clientId),
        client: client?.name || '',
        network,
        status,
        kanban: status === 'draft' ? 'idea' : 'production',
        createdBy: 'Ana Lima',
        approvedBy: null,
        scheduledAt: null,
      });
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="flex-1 overflow-y-auto">
      <Header title="Criação de Conteúdo" subtitle="Crie e edite posts para todos os canais" />
      <div className="p-6">
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Editor */}
          <div className="xl:col-span-2 space-y-4">
            {/* Tabs */}
            <div className="flex gap-1 bg-surface-900 border border-surface-800 rounded-xl p-1">
              {[{id:'editor',label:'Editor',icon:FileText},{id:'hashtags',label:'Hashtags',icon:Hash},{id:'templates',label:'Modelos',icon:Layers}].map(({id,label,icon:Icon}) => (
                <button key={id} onClick={() => setActiveTab(id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium flex-1 justify-center transition-colors ${activeTab === id ? 'bg-brand-600 text-white' : 'text-surface-400 hover:text-surface-200'}`}>
                  <Icon size={14} />{label}
                </button>
              ))}
            </div>

            {activeTab === 'editor' && (
              <div className="card p-6 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="label">Título interno</label>
                    <input className="input" value={form.title} onChange={e => setForm(f => ({...f, title: e.target.value}))} placeholder="Ex: Promoção de verão" />
                  </div>
                  <div>
                    <label className="label">Cliente</label>
                    <select className="input" value={form.clientId} onChange={e => setForm(f => ({...f, clientId: e.target.value}))}>
                      <option value="">Selecione...</option>
                      {clients.map(c => <option key={c.id} value={c.id}>{c.logo} {c.name}</option>)}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="label">Tipo de Post</label>
                  <div className="flex gap-2 flex-wrap">
                    {postTypes.map(({ id, icon: Icon, label }) => (
                      <button key={id} onClick={() => setForm(f => ({...f, type: id}))}
                        className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm border transition-colors ${form.type === id ? 'border-brand-500 bg-brand-600/20 text-brand-300' : 'border-surface-700 text-surface-400 hover:border-surface-600'}`}>
                        <Icon size={14} />{label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="label">Redes Sociais</label>
                  <div className="flex gap-2 flex-wrap">
                    {networks.map(n => (
                      <button key={n} onClick={() => toggleNetwork(n)}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm border transition-colors ${form.networks.includes(n) ? 'border-brand-500 bg-brand-600/20 text-brand-300' : 'border-surface-700 text-surface-400 hover:border-surface-600'}`}>
                        {networkIcons[n]} <span className="capitalize">{n}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="label mb-0">Legenda</label>
                    <button className="flex items-center gap-1 text-xs text-brand-400 hover:text-brand-300">
                      <Wand2 size={12} />IA Gerar
                    </button>
                  </div>
                  <textarea
                    className="input min-h-[140px] resize-none"
                    value={form.caption}
                    onChange={e => setForm(f => ({...f, caption: e.target.value}))}
                    placeholder="Escreva sua legenda aqui... Use #hashtags e @mentions"
                  />
                  <div className="text-xs text-surface-500 mt-1 text-right">{form.caption.length} caracteres</div>
                </div>

                <div>
                  <label className="label">Upload de Mídia</label>
                  <div className="border-2 border-dashed border-surface-700 rounded-xl p-8 text-center hover:border-brand-500/50 transition-colors cursor-pointer">
                    <Upload size={28} className="mx-auto text-surface-600 mb-2" />
                    <p className="text-sm text-surface-400">Arraste arquivos ou clique para fazer upload</p>
                    <p className="text-xs text-surface-600 mt-1">PNG, JPG, MP4, MOV até 100MB</p>
                  </div>
                </div>

                <div className="flex gap-3 pt-2">
                  <button onClick={() => handleSave('draft')} className="btn-secondary flex-1 justify-center">
                    Salvar Rascunho
                  </button>
                  <button onClick={() => handleSave('pending_approval')} className="btn-primary flex-1 justify-center">
                    {saved ? <><Check size={16} />Salvo!</> : <>Enviar para Aprovação</>}
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'hashtags' && (
              <div className="card p-6">
                <h3 className="section-title mb-4">Banco de Hashtags</h3>
                <div className="flex gap-2 mb-4">
                  <input className="input flex-1" placeholder="Buscar hashtags..." />
                  <button className="btn-primary"><Plus size={16} />Nova</button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {hashtags.map(h => (
                    <button key={h.id} onClick={() => addHashtag(h.tag)}
                      className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-surface-700 text-sm text-surface-300 hover:border-brand-500 hover:text-brand-300 transition-colors">
                      {h.tag}
                      <span className="badge-neutral badge text-xs">{h.uses}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'templates' && (
              <div className="card p-6">
                <h3 className="section-title mb-4">Banco de Modelos</h3>
                <div className="space-y-3">
                  {templates.map(t => (
                    <div key={t.id} className="card p-4 hover:border-surface-700 cursor-pointer" onClick={() => useTemplate(t)}>
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="font-medium text-surface-200">{t.name}</div>
                          <span className="badge-neutral badge text-xs mt-1">{t.category}</span>
                        </div>
                        <button className="btn-primary text-xs py-1 px-2">Usar</button>
                      </div>
                      <p className="text-xs text-surface-500 mt-2 line-clamp-2">{t.caption}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Preview */}
          <div className="space-y-4">
            <div className="card p-4">
              <div className="flex items-center gap-2 mb-3">
                <Eye size={16} className="text-surface-400" />
                <h3 className="font-medium text-surface-200">Pré-visualização</h3>
              </div>
              <div className="space-y-3">
                {form.networks.slice(0, 2).map(n => (
                  <PreviewCard key={n} network={n} caption={form.caption} type={form.type} />
                ))}
                {form.networks.length === 0 && (
                  <div className="text-center py-8 text-surface-600 text-sm">Selecione uma rede social</div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
