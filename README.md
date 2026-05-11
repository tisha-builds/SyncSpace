# SyncSpace — Team Collaboration, Reimagined

> Real-time channels, collaborative docs, and presence — all in one beautifully simple workspace.

---

## ✨ Features

- **Real-time chat** — Channels, direct messages, typing indicators, emoji reactions
- **Collaborative documents** — Create, edit, and publish docs with live collaborators
- **Presence & roles** — Online/away/offline status, owner/admin/member/guest roles
- **Smart notifications** — Unread badges, mentions, and activity alerts
- **Integrations** — GitHub, Google Drive, Figma (extensible)
- **Landing page** — Full marketing page with pricing
- **Socket.IO backend** — Ready to connect; mock mode works out of the box

---

## 🚀 Quick Start

```bash
npm install
npm run dev
# → http://localhost:5173
```

To also run the real backend:
```bash
cd backend
npm install express socket.io cors uuid
node server.js
# → http://localhost:4000

# Then set in .env.local:
VITE_WS_URL=http://localhost:4000
```

---

## 📁 Structure

```
src/
  assets/styles/      # Global CSS (TailwindCSS)
  components/         # Navbar, Sidebar, Avatar, AppLayout, LandingPage
  features/
    chat/             # ChatPanel, MessageItem
    documents/        # DocumentsView
    members/          # MembersView, SettingsView
  services/           # mockData, socket.ts
  store/              # Zustand global store
  types/              # TypeScript interfaces
  utils/              # Date formatting helpers
backend/
  server.js           # Express + Socket.IO API
```

---

## 🔧 Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Vite dev server |
| `npm run build` | Production build |
| `npm run lint` | ESLint |
| `npm test` | Jest |

---

## 🗺️ Migration Plan

| Stage | What to do |
|-------|-----------|
| 1 (current) | Mock data, full UI working |
| 2 | Connect `VITE_WS_URL`, run `backend/server.js` |
| 3 | Add Postgres/Firestore for message persistence |
| 4 | Auth — Firebase Auth or JWT |
| 5 | CRDT document co-editing (Yjs) |
| 6 | Mobile apps, push notifications |

---

## 🛠 Tech Stack

- **React 18** + **TypeScript** + **Vite**
- **TailwindCSS** — utility styling
- **Zustand** — global state
- **Socket.IO** — real-time events
- **Framer Motion** — animations
- **date-fns** — date formatting
- **Express** backend (backend/server.js)

---

## 📄 License

MIT
