# Tracky

Gamified task tracker with a digital pet that evolves based on what you actually do. Complete tasks → your Tracky levels up, changes form, and reflects your habits.

## How it works

- **Egg stage**: complete 10 tasks to hatch
- **Baby stage**: stats start at 50%, gain 50 EXP per task, decay by 5/day. Hit 1000 EXP to reach adult
- **Adult stage**: evolution path determined by your dominant task category — Athletic, Scholar, Social Butterfly, or Balanced. Continue leveling indefinitely with special animations

Tasks map to five stats (hygiene, health, social, environment, entertainment), each 0-100. Complete relevant tasks to boost stats +15. Stats decay -5/day. Warning at 30.

## Categories & Timeframes

5 categories: Hygiene, Diet & Fitness, Social, Cleaning, Hobby & Career
5 timeframes: Daily, Weekly, Monthly, Yearly, One-time
Repeatable tasks auto-renew. Task library saves templates for re-use.

## Stack

- **Backend**: Node.js, Express, TypeScript, PostgreSQL (Prisma ORM), JWT auth
- **Frontend**: React, TypeScript, Vite, Tailwind CSS, Framer Motion, React Router, Axios

## Quick start

```
npm run install:all
```

Set up `backend/.env`:
```
DATABASE_URL="postgresql://user:pass@localhost:5432/tracky_db"
JWT_SECRET="your-secret-here"
JWT_EXPIRES_IN="7d"
PORT=3001
NODE_ENV="development"
FRONTEND_URL="http://localhost:5173"
```

Set up `frontend/.env`:
```
VITE_API_URL=http://localhost:3001/api
```

```
npm run db:migrate
npm run dev
```

Backend on http://localhost:3001, frontend on http://localhost:5173.

## API

### Auth
- `POST /api/auth/register` — register
- `POST /api/auth/login` — login
- `GET /api/auth/me` — current user
- `POST /api/auth/change-password` — change password

### Tracky
- `GET /api/tracky` — get pet data
- `GET /api/tracky/mood` — get mood
- `GET /api/tracky/emotion` — get emotion

### Tasks
- `GET /api/tasks` — list with filters
- `POST /api/tasks` — create
- `PUT /api/tasks/:id` — update
- `DELETE /api/tasks/:id` — delete
- `POST /api/tasks/:id/complete` — complete (updates pet)

### Task Library
- `GET /api/task-library` — saved templates
- `POST /api/task-library` — save template
- `POST /api/task-library/:id/create-task` — create task from template
- `DELETE /api/task-library/:id` — remove template

## Project structure

```
tracky/
├── backend/
│   ├── src/
│   │   ├── routes/      # Route handlers
│   │   ├── services/    # Business logic
│   │   ├── middleware/   # Auth, validation
│   │   └── types/       # TypeScript types
│   └── prisma/          # Schema + migrations
├── frontend/
│   ├── src/
│   │   ├── components/  # Reusable UI
│   │   ├── pages/       # Page components
│   │   ├── contexts/    # React contexts
│   │   ├── services/    # API client
│   │   └── types/       # TypeScript types
└── package.json         # Monorepo root
```

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start both servers |
| `npm run dev:frontend` | Frontend only |
| `npm run dev:backend` | Backend only |
| `npm run build` | Build both |
| `npm run db:migrate` | Run migrations |
| `npm run db:generate` | Regenerate Prisma client |
| `npm run db:studio` | Open Prisma Studio |
| `npm run install:all` | Install all deps |

## Roadmap (rough)

- Timeframe auto-reset system
- Sprite-based pet animations
- Low-stat push notifications
- WebSockets for real-time updates
- Offline support (service worker)
- Mobile (React Native)

## License

ISC
