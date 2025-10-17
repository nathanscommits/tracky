# Tracky - Task Tracking RPG Tamagotchi App

Tracky is a gamified task management application that combines productivity with the charm of a digital pet. Level up your digital companion by completing real-life tasks across different categories!

## Features

### 🥚 Tracky Pet System
- **Egg Stage**: Complete 10 tasks to hatch your Tracky
- **Baby Stage**: Care for your Tracky with 50-1000 EXP needed to reach adulthood
- **Adult Stage**: Multiple evolution paths based on your task completion patterns
- **Evolution Paths**: Athletic, Scholar, Social Butterfly, or Balanced

### 📋 Task Management
- **Categories**: Hygiene, Diet & Fitness, Social, Cleaning, Hobby & Career
- **Timeframes**: Daily, Weekly, Monthly, Yearly, One-time
- **Repeatable Tasks**: Auto-renew for consistent habits
- **Task Library**: Save completed tasks for easy re-adding

### 🎮 Gamification
- **Stats System**: Track hygiene, health, social, environment, and entertainment levels
- **Real-time Updates**: Complete tasks to boost Tracky's stats
- **Visual Feedback**: See Tracky's mood and emotions change based on care
- **Progression**: Watch your pet evolve based on your lifestyle choices

## Tech Stack

### Backend
- **Node.js** with Express and TypeScript
- **PostgreSQL** database with Prisma ORM
- **JWT** authentication
- **RESTful API** design

### Frontend
- **React** with TypeScript and Vite
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **React Router** for navigation
- **Axios** for API communication

## Getting Started

### Prerequisites
- Node.js 18+ 
- PostgreSQL 14+
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd tracky
   ```

2. **Install dependencies**
   ```bash
   npm run install:all
   ```

3. **Set up environment variables**
   
   **Backend** (`backend/.env`):
   ```env
   DATABASE_URL="postgresql://username:password@localhost:5432/tracky_db"
   JWT_SECRET="your-super-secret-jwt-key-here"
   JWT_EXPIRES_IN="7d"
   PORT=3001
   NODE_ENV="development"
   FRONTEND_URL="http://localhost:5173"
   ```
   
   **Frontend** (`frontend/.env`):
   ```env
   VITE_API_URL=http://localhost:3001/api
   ```

4. **Set up the database**
   ```bash
   npm run db:migrate
   ```

5. **Start the development servers**
   ```bash
   npm run dev
   ```

   This will start:
   - Backend API on http://localhost:3001
   - Frontend app on http://localhost:5173

### Database Schema

The app uses the following main entities:

- **User**: Authentication and user data
- **Tracky**: Pet state, stats, and progression
- **Task**: Individual tasks with categories and timeframes
- **TaskLibrary**: Saved task templates
- **CompletedTask**: Task completion history

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user
- `POST /api/auth/change-password` - Change password

### Tracky
- `GET /api/tracky` - Get Tracky data
- `GET /api/tracky/mood` - Get Tracky mood
- `GET /api/tracky/emotion` - Get Tracky emotion

### Tasks
- `GET /api/tasks` - Get tasks with filters
- `POST /api/tasks` - Create new task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task
- `POST /api/tasks/:id/complete` - Complete task (updates Tracky)

### Task Library
- `GET /api/task-library` - Get saved tasks
- `POST /api/task-library` - Add task to library
- `POST /api/task-library/:id/create-task` - Create task from library
- `DELETE /api/task-library/:id` - Remove from library

## Game Mechanics

### Tracky Progression

1. **Egg Stage** (0-9 tasks completed)
   - Requires 10 tasks to hatch
   - Shows cracking animation as progress increases

2. **Baby Stage** (10+ tasks, 0-999 EXP)
   - All stats start at 50%
   - Gains 50 EXP per task completion
   - Stats decay by 5 points daily
   - Requires 1000 EXP to become adult

3. **Adult Stage** (1000+ EXP)
   - Evolution path determined by dominant stat
   - Continues gaining levels indefinitely
   - Special animations and abilities unlocked

### Evolution Paths

- **Athletic**: Dominant health/fitness tasks
- **Scholar**: Dominant hobby/career tasks  
- **Social Butterfly**: Dominant social tasks
- **Balanced**: Even distribution across categories

### Stat System

Each stat (hygiene, health, social, environment, entertainment) ranges from 0-100:
- **+15 points** per relevant task completion
- **-5 points** daily decay
- **Warning threshold** at 30 points
- **Visual indicators** for low stats

## Development

### Project Structure
```
tracky/
├── backend/           # Node.js API server
│   ├── src/
│   │   ├── routes/    # API route handlers
│   │   ├── services/  # Business logic
│   │   ├── middleware/ # Auth and other middleware
│   │   └── types/     # TypeScript type definitions
│   └── prisma/        # Database schema and migrations
├── frontend/          # React application
│   ├── src/
│   │   ├── components/ # Reusable UI components
│   │   ├── pages/     # Page components
│   │   ├── contexts/  # React contexts
│   │   ├── services/  # API client
│   │   └── types/     # TypeScript type definitions
└── package.json       # Monorepo configuration
```

### Available Scripts

```bash
# Development
npm run dev              # Start both frontend and backend
npm run dev:frontend     # Start frontend only
npm run dev:backend      # Start backend only

# Building
npm run build            # Build both apps
npm run build:frontend   # Build frontend
npm run build:backend    # Build backend

# Database
npm run db:migrate       # Run database migrations
npm run db:generate      # Generate Prisma client
npm run db:studio        # Open Prisma Studio

# Installation
npm run install:all      # Install all dependencies
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Future Enhancements

### Planned Features
- **Timeframe Reset System**: Automatic task renewal based on timeframes
- **Enhanced Animations**: Professional sprite-based animations
- **Notification System**: Low stat warnings and task reminders
- **Confetti Effects**: Celebration animations for task completion
- **Mobile App**: React Native version
- **Social Features**: Share progress, compete with friends
- **Customization**: Tracky accessories and themes

### Technical Improvements
- **Real-time Updates**: WebSocket integration
- **Offline Support**: Service worker implementation
- **Performance**: Virtual scrolling for large task lists
- **Testing**: Comprehensive test suite
- **CI/CD**: Automated deployment pipeline

## License

This project is licensed under the ISC License - see the LICENSE file for details.

## Acknowledgments

- Inspired by classic tamagotchi games
- Built with modern web technologies
- Designed for productivity and habit formation

---

**Happy tasking and take good care of your Tracky!** 🥚✨

