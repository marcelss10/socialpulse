# 🚀 SocialPulse — Social Media OS

Sistema completo de gestão de social media para agências digitais.

---

## ✨ Funcionalidades

| Módulo | Descrição |
|--------|-----------|
| 📊 Dashboard | Visão geral, métricas, posts do dia, aprovações pendentes |
| 👥 Clientes | Cadastro completo, redes vinculadas, equipe responsável |
| 📅 Calendário | Visualização mensal, semanal e lista com filtros |
| ✏️ Conteúdo | Editor de legendas, upload, carrosséis, reels, stories, preview por rede |
| ⏰ Agendamento | Individual, em massa, repetição, horário sugerido por IA |
| ✅ Aprovações | Aprovar/reprovar, feedback, link externo, WhatsApp |
| 📤 Publicação | Automática e manual para Instagram, Facebook, LinkedIn, TikTok, Pinterest, YouTube |
| 🖼️ Biblioteca | Fotos, vídeos, logos, pastas por cliente, busca |
| 👤 Equipe | Admin, Social Media, Designer, Cliente, permissões e acesso |
| 🗂️ Kanban | Fluxo Ideia → Produção → Design → Revisão → Aprovação → Agendado → Publicado |
| 📈 Relatórios | Alcance, impressões, engajamento, seguidores, exportação PDF |
| 🤖 IA | Gerar legendas, calendário, hashtags, horários, análise de desempenho |
| 🔔 Notificações | Push, e-mail, WhatsApp com configurações por tipo de evento |
| 💰 Financeiro | Contratos, planos, faturas, pagamentos |
| ⚙️ Configurações | Redes conectadas, templates, agência, white label, integrações, segurança |

---

## 🛠️ Tecnologias

- **React 18** + **React Router v6**
- **Vite** (bundler)
- **Tailwind CSS** (estilização)
- **Recharts** (gráficos)
- **Lucide React** (ícones)
- **date-fns** (manipulação de datas)

---

## 🚀 Como rodar

### Pré-requisitos
- Node.js 18+
- npm ou yarn

### Instalação

```bash
# 1. Entre na pasta do projeto
cd socialpulse

# 2. Instale as dependências
npm install

# 3. Inicie o servidor de desenvolvimento
npm run dev
```

Acesse: **http://localhost:5173**

### Build para produção

```bash
npm run build
npm run preview
```

---

## 📁 Estrutura do projeto

```
socialpulse/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── src/
    ├── main.jsx              # Entry point
    ├── App.jsx               # Roteamento principal
    ├── index.css             # Estilos globais + Tailwind
    ├── components/
    │   ├── Sidebar.jsx       # Navegação lateral
    │   └── Header.jsx        # Cabeçalho das páginas
    ├── data/
    │   └── mockData.js       # Dados de exemplo
    ├── hooks/
    │   └── useApp.jsx        # Context global da aplicação
    └── pages/
        ├── Dashboard.jsx
        ├── Clients.jsx
        ├── Calendar.jsx
        ├── Content.jsx
        ├── Scheduling.jsx
        ├── Approvals.jsx
        ├── Publishing.jsx
        ├── Media.jsx
        ├── Team.jsx
        ├── Kanban.jsx
        ├── Reports.jsx
        ├── AIPage.jsx
        ├── Notifications.jsx
        ├── Financial.jsx
        └── Settings.jsx
```

---

## 🎨 Customização

### Cores
Edite `tailwind.config.js` → `theme.extend.colors.brand` para mudar a cor principal.

### White Label
Acesse **Configurações → White Label** para personalizar nome, logo e cor da plataforma.

### Dados
Os dados de exemplo estão em `src/data/mockData.js`. Substitua pelas suas APIs reais.

---

## 📌 Próximos passos (backend)

Para produção, implemente:
- Autenticação JWT / OAuth
- APIs para redes sociais (Meta API, LinkedIn API, TikTok API)
- Banco de dados (PostgreSQL recomendado)
- Armazenamento de mídia (S3 / Cloudinary)
- Filas de agendamento (Redis + Bull)
- Webhooks de publicação

---

**Desenvolvido com ❤️ — SocialPulse © 2026**
