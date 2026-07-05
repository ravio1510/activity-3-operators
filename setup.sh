#!/bin/bash
echo "🚀 Setting up Activity 03: Operators..."
echo ""
if ! command -v npm &> /dev/null; then
    echo "❌ npm not installed. Visit https://nodejs.org/"
    echo "💡 Alternative: Open index.html directly"
    exit 1
fi
echo "📦 Installing dependencies..."
npm install
if [ $? -eq 0 ]; then
    echo "✅ Setup complete!"
    echo "🎯 Run 'npm start' then open http://localhost:8080"
    echo "📚 Goal: Master arithmetic operators (+, -, *, /, %)"
    echo "⏱️  Time: 60-75 minutes"
else
    echo "❌ Installation failed"
fi
