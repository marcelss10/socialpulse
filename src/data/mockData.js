export const mockClients = [
  { id: 1, name: 'TechVision Ltda', logo: '🚀', industry: 'Tecnologia', status: 'active', networks: ['instagram', 'linkedin', 'facebook'], team: ['Ana Lima', 'Bruno Costa'], color: '#6366f1', posts: 24, engagement: '4.2%', followers: 12400 },
  { id: 2, name: 'Café Aroma', logo: '☕', industry: 'Alimentação', status: 'active', networks: ['instagram', 'facebook', 'tiktok'], team: ['Carla Dias'], color: '#f59e0b', posts: 18, engagement: '6.8%', followers: 8900 },
  { id: 3, name: 'Fit Studio', logo: '💪', industry: 'Fitness', status: 'active', networks: ['instagram', 'youtube', 'tiktok'], team: ['Bruno Costa', 'Diana Ramos'], color: '#10b981', posts: 32, engagement: '5.1%', followers: 21000 },
  { id: 4, name: 'Moda Elegante', logo: '👗', industry: 'Moda', status: 'pending', networks: ['instagram', 'pinterest', 'tiktok'], team: ['Ana Lima'], color: '#ec4899', posts: 8, engagement: '3.9%', followers: 5600 },
  { id: 5, name: 'Construções Silva', logo: '🏗️', industry: 'Construção', status: 'active', networks: ['linkedin', 'facebook'], team: ['Carlos Melo'], color: '#f97316', posts: 12, engagement: '2.1%', followers: 3200 },
];

export const mockTeam = [
  { id: 1, name: 'Ana Lima', role: 'admin', avatar: 'AL', email: 'ana@socialpulse.com', clients: [1, 4], active: true },
  { id: 2, name: 'Bruno Costa', role: 'social_media', avatar: 'BC', email: 'bruno@socialpulse.com', clients: [1, 3], active: true },
  { id: 3, name: 'Carla Dias', role: 'designer', avatar: 'CD', email: 'carla@socialpulse.com', clients: [2], active: true },
  { id: 4, name: 'Diana Ramos', role: 'social_media', avatar: 'DR', email: 'diana@socialpulse.com', clients: [3], active: true },
  { id: 5, name: 'Carlos Melo', role: 'social_media', avatar: 'CM', email: 'carlos@socialpulse.com', clients: [5], active: false },
];

export const mockPosts = [
  { id: 1, clientId: 1, client: 'TechVision Ltda', title: 'Lançamento do novo produto', caption: 'Apresentamos nossa mais nova solução de IA para empresas. 🚀 #tecnologia #inovação', network: 'instagram', status: 'scheduled', scheduledAt: '2026-06-22T09:00', type: 'image', kanban: 'scheduled', createdBy: 'Bruno Costa', approvedBy: 'Ana Lima', thumbnail: null },
  { id: 2, clientId: 2, client: 'Café Aroma', title: 'Promoção de Inverno', caption: 'Que tal esquentar este inverno com nosso café especial? ☕ #café #inverno', network: 'instagram', status: 'pending_approval', scheduledAt: '2026-06-22T10:30', type: 'carousel', kanban: 'approval', createdBy: 'Carla Dias', approvedBy: null, thumbnail: null },
  { id: 3, clientId: 3, client: 'Fit Studio', title: 'Treino do dia', caption: 'Qual é o seu exercício favorito? 💪 #fitness #treino #saúde', network: 'tiktok', status: 'published', scheduledAt: '2026-06-21T07:00', type: 'reel', kanban: 'published', createdBy: 'Diana Ramos', approvedBy: 'Diana Ramos', thumbnail: null },
  { id: 4, clientId: 1, client: 'TechVision Ltda', title: 'Case de Sucesso', caption: 'Como a TechVision ajudou empresa X a crescer 300% com automação.', network: 'linkedin', status: 'draft', scheduledAt: null, type: 'image', kanban: 'production', createdBy: 'Bruno Costa', approvedBy: null, thumbnail: null },
  { id: 5, clientId: 4, client: 'Moda Elegante', title: 'Nova coleção outono', caption: 'A beleza do outono em cada peça. Conheça nossa nova coleção! 👗', network: 'instagram', status: 'revision', scheduledAt: '2026-06-24T14:00', type: 'carousel', kanban: 'revision', createdBy: 'Ana Lima', approvedBy: null, thumbnail: null },
  { id: 6, clientId: 2, client: 'Café Aroma', title: 'Receita especial', caption: 'Aprenda a fazer o cappuccino perfeito em casa! ☕✨', network: 'facebook', status: 'scheduled', scheduledAt: '2026-06-23T11:00', type: 'video', kanban: 'scheduled', createdBy: 'Carla Dias', approvedBy: 'Carla Dias', thumbnail: null },
  { id: 7, clientId: 3, client: 'Fit Studio', title: 'Depoimento aluno', caption: 'Veja a transformação incrível do João em 3 meses conosco! 🔥', network: 'instagram', status: 'idea', scheduledAt: null, type: 'reel', kanban: 'idea', createdBy: 'Diana Ramos', approvedBy: null, thumbnail: null },
  { id: 8, clientId: 5, client: 'Construções Silva', title: 'Obra concluída', caption: 'Mais uma entrega realizada com excelência! 🏗️ #construção #qualidade', network: 'facebook', status: 'published', scheduledAt: '2026-06-20T08:00', type: 'image', kanban: 'published', createdBy: 'Carlos Melo', approvedBy: 'Carlos Melo', thumbnail: null },
];

export const mockNotifications = [
  { id: 1, type: 'approval', message: 'Café Aroma aguarda aprovação do post "Promoção de Inverno"', time: '5 min atrás', read: false, urgent: true },
  { id: 2, type: 'published', message: 'Post "Treino do dia" publicado com sucesso no TikTok', time: '2 horas atrás', read: false, urgent: false },
  { id: 3, type: 'comment', message: 'Bruno Costa comentou no post "Case de Sucesso"', time: '3 horas atrás', read: true, urgent: false },
  { id: 4, type: 'error', message: 'Erro ao publicar post da Moda Elegante no Instagram', time: '5 horas atrás', read: false, urgent: true },
  { id: 5, type: 'approval', message: 'Nova solicitação de aprovação: TechVision Ltda', time: '1 dia atrás', read: true, urgent: false },
];

export const mockMetrics = {
  totalClients: 5,
  activeClients: 4,
  postsToday: 3,
  publishedToday: 1,
  pendingApproval: 2,
  totalPosts: 8,
  scheduledThisWeek: 5,
  engagement: 4.42,
  reach: 87400,
  impressions: 214500,
};

export const mockHashtags = [
  { id: 1, tag: '#tecnologia', uses: 45, category: 'Tech' },
  { id: 2, tag: '#inovação', uses: 38, category: 'Tech' },
  { id: 3, tag: '#fitness', uses: 62, category: 'Saúde' },
  { id: 4, tag: '#treino', uses: 54, category: 'Saúde' },
  { id: 5, tag: '#café', uses: 29, category: 'Alimentação' },
  { id: 6, tag: '#moda', uses: 41, category: 'Moda' },
  { id: 7, tag: '#marketing', uses: 33, category: 'Business' },
  { id: 8, tag: '#empreendedorismo', uses: 27, category: 'Business' },
];

export const mockTemplates = [
  { id: 1, name: 'Promoção Relâmpago', category: 'Vendas', caption: '🚨 PROMOÇÃO RELÂMPAGO! Aproveite [X]% de desconto em [PRODUTO] por tempo limitado! ⏰ Corra e garanta o seu! #promoção #desconto', network: 'all' },
  { id: 2, name: 'Depoimento Cliente', category: 'Social Proof', caption: '⭐️ O que nossos clientes dizem: "[DEPOIMENTO]" — [NOME DO CLIENTE] ❤️ Sua história também pode ser assim! #depoimento #resultado', network: 'all' },
  { id: 3, name: 'Dica Rápida', category: 'Educativo', caption: '💡 Dica rápida: [DICA] Gostou? Salva esse post para não perder! 📌 #dica #aprendizado #conhecimento', network: 'all' },
  { id: 4, name: 'Bastidores', category: 'Engajamento', caption: '👀 Vem ver os bastidores de [EMPRESA]! [DESCRIÇÃO] Curte se quiser ver mais conteúdo assim! 🙌', network: 'instagram' },
];

export const networkColors = {
  instagram: '#E1306C',
  facebook: '#1877F2',
  linkedin: '#0A66C2',
  tiktok: '#000000',
  pinterest: '#E60023',
  youtube: '#FF0000',
  twitter: '#1DA1F2',
};

export const networkIcons = {
  instagram: '📷',
  facebook: '📘',
  linkedin: '💼',
  tiktok: '🎵',
  pinterest: '📌',
  youtube: '▶️',
  twitter: '🐦',
};

export const statusConfig = {
  published: { label: 'Publicado', color: 'badge-success' },
  scheduled: { label: 'Agendado', color: 'badge-brand' },
  pending_approval: { label: 'Aguard. Aprovação', color: 'badge-warning' },
  draft: { label: 'Rascunho', color: 'badge-neutral' },
  revision: { label: 'Em Revisão', color: 'badge-info' },
  rejected: { label: 'Reprovado', color: 'badge-danger' },
  idea: { label: 'Ideia', color: 'badge-neutral' },
};

export const roleConfig = {
  admin: { label: 'Administrador', color: 'badge-brand' },
  social_media: { label: 'Social Media', color: 'badge-info' },
  designer: { label: 'Designer', color: 'badge-warning' },
  client: { label: 'Cliente', color: 'badge-neutral' },
};

export const mockFinancial = [
  { id: 1, clientId: 1, plan: 'Premium', value: 2500, status: 'active', nextDue: '2026-07-01', paymentMethod: 'PIX' },
  { id: 2, clientId: 2, plan: 'Básico', value: 890, status: 'active', nextDue: '2026-07-05', paymentMethod: 'Cartão' },
  { id: 3, clientId: 3, plan: 'Premium', value: 2500, status: 'active', nextDue: '2026-07-10', paymentMethod: 'Boleto' },
  { id: 4, clientId: 4, plan: 'Básico', value: 890, status: 'pending', nextDue: '2026-06-22', paymentMethod: 'PIX' },
  { id: 5, clientId: 5, plan: 'Intermediário', value: 1490, status: 'active', nextDue: '2026-07-15', paymentMethod: 'Cartão' },
];
