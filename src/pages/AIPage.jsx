import React, { useState } from 'react';
import { Sparkles, Wand2, Hash, Calendar, Clock, TrendingUp, Send, RefreshCw, Copy, Check } from 'lucide-react';
import Header from '../components/Header';
import { useApp } from '../hooks/useApp';

const aiTools = [
  { id: 'caption', icon: Wand2, label: 'Gerar Legenda', desc: 'Crie legendas engajantes com IA', color: 'from-brand-600/20 to-brand-600/5' },
  { id: 'calendar', icon: Calendar, label: 'Calendário de Conteúdo', desc: 'Gere um calendário completo', color: 'from-purple-600/20 to-purple-600/5' },
  { id: 'hashtags', icon: Hash, label: 'Sugestão de Hashtags', desc: 'Hashtags relevantes para seu nicho', color: 'from-pink-600/20 to-pink-600/5' },
  { id: 'timing', icon: Clock, label: 'Melhor Horário', desc: 'IA analisa quando publicar', color: 'from-amber-600/20 to-amber-600/5' },
  { id: 'performance', icon: TrendingUp, label: 'Análise de Desempenho', desc: 'Insights baseados nos seus dados', color: 'from-emerald-600/20 to-emerald-600/5' },
  { id: 'spelling', icon: Check, label: 'Revisão Ortográfica', desc: 'Corrija e melhore o texto', color: 'from-blue-600/20 to-blue-600/5' },
];

const sampleCaptions = {
  instagram: "🚀 Inovação não é sobre ter as melhores ferramentas — é sobre usá-las da forma certa.\n\nNa [EMPRESA], entendemos que cada cliente tem uma jornada única. Por isso, desenvolvemos soluções personalizadas que se adaptam às suas necessidades reais.\n\nQual é o seu maior desafio hoje? Conta pra gente nos comentários! 👇\n\n#tecnologia #inovação #transformaçãodigital #empreendedorismo #gestão",
  linkedin: "Nos últimos 6 meses, acompanhamos empresas que implementaram automação em seus processos e o resultado foi consistente: redução de até 40% no tempo operacional.\n\nMas além dos números, o que mais nos surpreendeu foi a mudança cultural — equipes mais focadas em estratégia, menos em tarefas repetitivas.\n\nQual é o seu próximo passo em direção à transformação digital?\n\n#tecnologia #automação #produtividade #liderança",
};

const calendarIdeas = [
  { day: 'Seg', idea: 'Dica educativa sobre o setor', type: 'Educativo' },
  { day: 'Ter', idea: 'Bastidores da empresa', type: 'Engajamento' },
  { day: 'Qua', idea: 'Depoimento de cliente', type: 'Social Proof' },
  { day: 'Qui', idea: 'Post de produto/serviço', type: 'Vendas' },
  { day: 'Sex', idea: 'Meme ou humor do nicho', type: 'Entretenimento' },
  { day: 'Sáb', idea: 'Conteúdo inspiracional', type: 'Inspiração' },
  { day: 'Dom', idea: 'Interação/enquete', type: 'Engajamento' },
];

export default function AIPage() {
  const { clients } = useApp();
  const [activeTool, setActiveTool] = useState('caption');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState('');
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ client: '', network: 'instagram', topic: '', tone: 'profissional' });

  const handleGenerate = () => {
    setLoading(true);
    setResult('');
    setTimeout(() => {
      if (activeTool === 'caption') {
        setResult(sampleCaptions[form.network] || sampleCaptions.instagram);
      } else if (activeTool === 'calendar') {
        setResult('CALENDAR');
      } else if (activeTool === 'hashtags') {
        setResult('#inovação #tecnologia #transformaçãodigital #empreendedorismo #marketing #negócios #gestão #produtividade #startups #futuro #automatização #digitalmarketing #businessgrowth #estrategia #marketingdigital');
      } else if (activeTool === 'timing') {
        setResult('TIMING');
      } else if (activeTool === 'performance') {
        setResult('PERFORMANCE');
      }
      setLoading(false);
    }, 1500);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex-1 overflow-y-auto">
      <Header title="Inteligência Artificial" subtitle="Ferramentas de IA para otimizar seu conteúdo" />
      <div className="p-6">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
          {aiTools.map(tool => (
            <button
              key={tool.id}
              onClick={() => { setActiveTool(tool.id); setResult(''); }}
              className={`p-4 rounded-xl border text-left transition-all bg-gradient-to-br ${tool.color} ${activeTool === tool.id ? 'border-brand-500 ring-2 ring-brand-500/30' : 'border-surface-700 hover:border-surface-600'}`}
            >
              <tool.icon size={20} className={activeTool === tool.id ? 'text-brand-400' : 'text-surface-400'} />
              <div className="text-xs font-semibold text-surface-200 mt-2 leading-tight">{tool.label}</div>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Config */}
          <div className="card p-6 space-y-4">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles size={18} className="text-brand-400" />
              <h3 className="section-title">{aiTools.find(t => t.id === activeTool)?.label}</h3>
            </div>

            {(activeTool === 'caption' || activeTool === 'spelling') && (
              <>
                <div>
                  <label className="label">Cliente</label>
                  <select className="input" value={form.client} onChange={e => setForm(f => ({...f, client: e.target.value}))}>
                    <option value="">Selecione o cliente...</option>
                    {clients.map(c => <option key={c.id} value={c.id}>{c.logo} {c.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="label">Rede Social</label>
                  <select className="input" value={form.network} onChange={e => setForm(f => ({...f, network: e.target.value}))}>
                    {['instagram','facebook','linkedin','tiktok'].map(n => <option key={n} value={n} className="capitalize">{n}</option>)}
                  </select>
                </div>
                <div>
                  <label className="label">Tema / Assunto</label>
                  <textarea className="input resize-none" rows={3} value={form.topic} onChange={e => setForm(f => ({...f, topic: e.target.value}))} placeholder="Ex: Lançamento de produto, dica de produtividade, promoção especial..." />
                </div>
                <div>
                  <label className="label">Tom de Voz</label>
                  <select className="input" value={form.tone} onChange={e => setForm(f => ({...f, tone: e.target.value}))}>
                    {['profissional','descontraído','inspiracional','humorístico','educativo','vendedor'].map(t => <option key={t} value={t} className="capitalize">{t}</option>)}
                  </select>
                </div>
              </>
            )}

            {activeTool === 'hashtags' && (
              <>
                <div>
                  <label className="label">Nicho / Setor</label>
                  <input className="input" placeholder="Ex: fitness, tecnologia, moda..." />
                </div>
                <div>
                  <label className="label">Quantidade</label>
                  <select className="input">
                    <option>15 hashtags</option>
                    <option>20 hashtags</option>
                    <option>30 hashtags</option>
                  </select>
                </div>
              </>
            )}

            {activeTool === 'calendar' && (
              <>
                <div>
                  <label className="label">Cliente</label>
                  <select className="input">
                    <option value="">Selecione...</option>
                    {clients.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="label">Período</label>
                  <select className="input">
                    <option>1 semana</option>
                    <option>2 semanas</option>
                    <option>1 mês</option>
                  </select>
                </div>
                <div>
                  <label className="label">Frequência</label>
                  <select className="input">
                    <option>1x por dia</option>
                    <option>3x por semana</option>
                    <option>5x por semana</option>
                  </select>
                </div>
              </>
            )}

            <button onClick={handleGenerate} disabled={loading} className="btn-primary w-full justify-center">
              {loading ? (
                <><RefreshCw size={16} className="animate-spin" />Gerando...</>
              ) : (
                <><Sparkles size={16} />Gerar com IA</>
              )}
            </button>
          </div>

          {/* Result */}
          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="section-title">Resultado</h3>
              {result && (
                <button onClick={handleCopy} className="btn-ghost text-xs">
                  {copied ? <><Check size={12} className="text-emerald-400" />Copiado!</> : <><Copy size={12} />Copiar</>}
                </button>
              )}
            </div>

            {loading && (
              <div className="flex flex-col items-center justify-center py-12 gap-3">
                <div className="w-10 h-10 rounded-full border-2 border-brand-500 border-t-transparent animate-spin" />
                <p className="text-sm text-surface-400">IA gerando conteúdo...</p>
              </div>
            )}

            {!loading && !result && (
              <div className="flex flex-col items-center justify-center py-12 text-surface-600">
                <Sparkles size={32} className="mb-2" />
                <p className="text-sm">Configure e clique em "Gerar com IA"</p>
              </div>
            )}

            {!loading && result === 'CALENDAR' && (
              <div className="space-y-2">
                <p className="text-xs text-surface-400 mb-3">Sugestão de calendário para a semana:</p>
                {calendarIdeas.map(item => (
                  <div key={item.day} className="flex items-center gap-3 p-3 bg-surface-800 rounded-lg">
                    <div className="w-8 h-8 rounded-lg bg-brand-600/20 flex items-center justify-center text-xs font-bold text-brand-400 flex-shrink-0">{item.day}</div>
                    <div className="flex-1">
                      <div className="text-sm text-surface-200">{item.idea}</div>
                    </div>
                    <span className="badge badge-neutral text-xs">{item.type}</span>
                  </div>
                ))}
              </div>
            )}

            {!loading && result && result !== 'CALENDAR' && result !== 'TIMING' && result !== 'PERFORMANCE' && (
              <div>
                <div className="bg-surface-800 rounded-xl p-4 text-sm text-surface-300 leading-relaxed whitespace-pre-line">{result}</div>
                <div className="flex gap-2 mt-3">
                  <button onClick={handleGenerate} className="btn-secondary flex-1 justify-center text-xs">
                    <RefreshCw size={12} />Regenerar
                  </button>
                  <button className="btn-primary flex-1 justify-center text-xs">
                    <Send size={12} />Usar este
                  </button>
                </div>
              </div>
            )}

            {!loading && result === 'TIMING' && (
              <div className="space-y-3">
                <p className="text-sm text-surface-400">Melhores horários baseados no seu histórico:</p>
                {[{t:'18:30',score:95,desc:'Maior engajamento da semana'},{t:'12:00',score:88,desc:'Pico do horário de almoço'},{t:'08:00',score:82,desc:'Início da manhã ativo'},{t:'21:00',score:75,desc:'Noite — boa para entretenimento'}].map(h => (
                  <div key={h.t} className="flex items-center gap-3 p-3 bg-surface-800 rounded-xl">
                    <div className="text-lg font-display font-bold text-brand-400 w-14">{h.t}</div>
                    <div className="flex-1">
                      <div className="text-xs text-surface-400">{h.desc}</div>
                      <div className="mt-1 h-1.5 bg-surface-700 rounded-full overflow-hidden">
                        <div className="h-full bg-brand-500 rounded-full" style={{ width: `${h.score}%` }} />
                      </div>
                    </div>
                    <span className={`badge text-xs ${h.score >= 90 ? 'badge-success' : 'badge-warning'}`}>{h.score}%</span>
                  </div>
                ))}
              </div>
            )}

            {!loading && result === 'PERFORMANCE' && (
              <div className="space-y-3 text-sm">
                <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl">
                  <div className="font-semibold text-emerald-300 mb-1">✅ Pontos Fortes</div>
                  <ul className="text-surface-300 space-y-1 text-xs">
                    <li>• Posts de carrossel têm 2x mais engajamento</li>
                    <li>• Conteúdo postado às 18h performa 35% melhor</li>
                    <li>• Hashtags de nicho aumentam o alcance orgânico</li>
                  </ul>
                </div>
                <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl">
                  <div className="font-semibold text-amber-300 mb-1">⚠️ Oportunidades</div>
                  <ul className="text-surface-300 space-y-1 text-xs">
                    <li>• Aumentar frequência de Reels (TikTok/Instagram)</li>
                    <li>• Explorar LinkedIn para B2B</li>
                    <li>• Responder comentários nas primeiras 2h</li>
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
