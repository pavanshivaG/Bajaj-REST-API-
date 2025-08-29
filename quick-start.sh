#!/bin/bash

echo "🚀 BAJAJ REST API Quick Start"
echo "=============================="

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm first."
    exit 1
fi

echo "✅ Node.js and npm are installed"

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Start the server in background
echo "🚀 Starting the server..."
npm start &
SERVER_PID=$!

# Wait for server to start
echo "⏳ Waiting for server to start..."
sleep 3

# Test the API
echo "🧪 Testing the API..."
node test.js

# Stop the server
echo "🛑 Stopping the server..."
kill $SERVER_PID

echo ""
echo "✅ Quick start completed!"
echo "📝 To run the server manually: npm start"
echo "📝 To test the API: node test.js"
echo "📝 To deploy: Follow instructions in deploy.md"
