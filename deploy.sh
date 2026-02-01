#!/bin/bash

# LLM Chat Interface Deployment Script

echo "🚀 Starting LLM Chat Interface Deployment..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "❌ Node.js version 18+ is required. Current version: $(node -v)"
    exit 1
fi

echo "✅ Node.js version check passed: $(node -v)"

# Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Failed to install dependencies"
    exit 1
fi

echo "✅ Dependencies installed successfully"

# Run linting
echo "🔍 Running linting..."
npm run lint

if [ $? -ne 0 ]; then
    echo "⚠️  Linting found issues, but continuing deployment..."
fi

# Build the application
echo "🏗️  Building application..."
npm run build

if [ $? -ne 0 ]; then
    echo "❌ Build failed"
    exit 1
fi

echo "✅ Build completed successfully"

# Check if .next directory exists
if [ ! -d ".next" ]; then
    echo "❌ Build output directory .next not found"
    exit 1
fi

echo "✅ Build output verified"

# Deployment options
echo ""
echo "🎯 Deployment Options:"
echo "1. Start production server locally"
echo "2. Build Docker image"
echo "3. Deploy to Vercel (requires Vercel CLI)"
echo "4. Exit"

read -p "Choose deployment option (1-4): " choice

case $choice in
    1)
        echo "🌟 Starting production server..."
        npm start
        ;;
    2)
        echo "🐳 Building Docker image..."
        docker build -t llm-chat-interface .
        if [ $? -eq 0 ]; then
            echo "✅ Docker image built successfully"
            echo "Run with: docker run -p 3000:3000 llm-chat-interface"
        else
            echo "❌ Docker build failed"
            exit 1
        fi
        ;;
    3)
        echo "🚀 Deploying to Vercel..."
        if command -v vercel &> /dev/null; then
            vercel --prod
        else
            echo "❌ Vercel CLI not found. Install with: npm i -g vercel"
            exit 1
        fi
        ;;
    4)
        echo "👋 Exiting deployment script"
        exit 0
        ;;
    *)
        echo "❌ Invalid option"
        exit 1
        ;;
esac

echo "🎉 Deployment completed!"
