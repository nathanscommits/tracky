#!/bin/bash

# Tracky Setup Script
echo "🥚 Setting up Tracky - Task Tracking RPG Tamagotchi App"
echo "=================================================="

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ and try again."
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "❌ Node.js version 18+ is required. Current version: $(node -v)"
    exit 1
fi

echo "✅ Node.js $(node -v) detected"

# Check if PostgreSQL is installed
if ! command -v psql &> /dev/null; then
    echo "⚠️  PostgreSQL is not installed. Please install PostgreSQL 14+ and create a database."
    echo "   You can also use Docker: docker run --name tracky-postgres -e POSTGRES_DB=tracky_db -e POSTGRES_USER=tracky_user -e POSTGRES_PASSWORD=tracky_password -p 5432:5432 -d postgres:15-alpine"
    exit 1
fi

echo "✅ PostgreSQL detected"

# Install dependencies
echo "📦 Installing dependencies..."
npm run install:all

if [ $? -ne 0 ]; then
    echo "❌ Failed to install dependencies"
    exit 1
fi

echo "✅ Dependencies installed successfully"

# Set up environment files
echo "🔧 Setting up environment files..."

# Backend .env
if [ ! -f "backend/.env" ]; then
    cp backend/env.example backend/.env
    echo "✅ Created backend/.env from template"
    echo "⚠️  Please update backend/.env with your database credentials"
else
    echo "✅ backend/.env already exists"
fi

# Frontend .env
if [ ! -f "frontend/.env" ]; then
    cp frontend/env.example frontend/.env
    echo "✅ Created frontend/.env from template"
else
    echo "✅ frontend/.env already exists"
fi

# Database setup
echo "🗄️  Setting up database..."
cd backend
npx prisma migrate dev --name init
npx prisma generate
cd ..

if [ $? -ne 0 ]; then
    echo "❌ Failed to set up database. Please check your DATABASE_URL in backend/.env"
    exit 1
fi

echo "✅ Database setup completed"

echo ""
echo "🎉 Setup completed successfully!"
echo ""
echo "Next steps:"
echo "1. Update backend/.env with your database credentials"
echo "2. Run 'npm run dev' to start both frontend and backend"
echo "3. Visit http://localhost:5173 to see your Tracky app!"
echo ""
echo "Happy tasking and take good care of your Tracky! 🥚✨"

