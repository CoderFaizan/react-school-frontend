# EduSphere — School Management Admin Dashboard

Premium, enterprise-grade **frontend-only** admin dashboard for school management. Built with React, TypeScript, Vite, Tailwind CSS, ShadCN-style UI, React Router, Framer Motion, Recharts, and Lucide icons.

## Features

- Collapsible sidebar with multi-level navigation and menu search
- Responsive mobile drawer sidebar
- Top navbar with search, notifications, messages, theme toggle, profile menu, breadcrumbs
- Dashboard with stat cards, Recharts analytics, data tables, quick actions, activity timeline
- Dark/light mode with persistent localStorage theme
- Placeholder routes for all modules (backend coming later)

## Tech Stack

- React 19 + TypeScript
- Vite 8
- Tailwind CSS v4
- ShadCN-style Radix UI components
- React Router v7
- Framer Motion
- Recharts
- Lucide React

## Getting Started

```bash
cd school-management
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Scripts

| Command        | Description              |
|----------------|--------------------------|
| `npm run dev`  | Start development server |
| `npm run build`| Production build         |
| `npm run preview` | Preview production build |

## Project Structure

```plaintext
src/
├── app/           # App root
├── components/    # UI, layout, dashboard widgets
├── layouts/       # Dashboard shell
├── pages/         # Route pages
├── routes/        # React Router config
├── hooks/         # Theme, sidebar state
├── data/          # Static mock data
├── types/         # TypeScript types
├── utils/         # Helpers (cn)
└── styles/        # Global CSS + theme tokens
```

## Note

This phase is **UI only** — no backend, APIs, database, or authentication.
