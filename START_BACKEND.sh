#!/bin/bash

# Quick Start Script for AapkiZameen Backend (Mac/Linux)

echo ""
echo "╔════════════════════════════════════════════════════════════╗"
echo "║     AapkiZameen Backend Quick Start Script                 ║"
echo "╚════════════════════════════════════════════════════════════╝"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed!"
    echo "Please download and install Node.js from https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js found: "
node --version
echo ""

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed!"
    echo "Please install Node.js which includes npm"
    exit 1
fi

echo "✅ npm found: "
npm --version
echo ""

# Navigate to backend folder
if [ ! -d "backend" ]; then
    echo "❌ Backend folder not found!"
    echo "Make sure you're running this script from the project root directory"
    exit 1
fi

cd backend
echo "✅ Navigated to backend folder"
echo ""

# Check if .env file exists
if [ ! -f ".env" ]; then
    echo "⚠️  .env file not found!"
    echo "Creating .env from .env.example..."
    cp .env.example .env
    echo ""
    echo "📝 IMPORTANT: Edit backend/.env with your email credentials!"
    echo ""
fi

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
    if [ $? -ne 0 ]; then
        echo "❌ Failed to install dependencies"
        exit 1
    fi
    echo "✅ Dependencies installed successfully"
    echo ""
else
    echo "✅ Dependencies already installed"
    echo ""
fi

# Display instructions
echo "╔════════════════════════════════════════════════════════════╗"
echo "║            Setup Instructions                              ║"
echo "╚════════════════════════════════════════════════════════════╝"
echo ""
echo "1️⃣  CONFIGURE EMAIL (REQUIRED)"
echo "    - Edit backend/.env with your email credentials"
echo "    - Gmail users: Use App Password (not regular password)"
echo "    - See BACKEND_SETUP_GUIDE.md for detailed instructions"
echo ""
echo "2️⃣  START THE SERVER"
echo "    npm run dev     (development mode with auto-reload)"
echo "    npm start       (production mode)"
echo ""
echo "3️⃣  TEST THE SERVER"
echo "    Open browser: http://localhost:5000/api/health"
echo "    Should see: {\"status\":\"Server is running\"...}"
echo ""
echo "4️⃣  SERVE FRONTEND"
echo "    From public folder: python -m http.server 5000"
echo "    Or use any other local server"
echo ""
echo "╔════════════════════════════════════════════════════════════╗"
echo "║            Starting Backend Server...                      ║"
echo "╚════════════════════════════════════════════════════════════╝"
echo ""

# Start the development server
npm run dev
