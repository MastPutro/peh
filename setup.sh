#!/bin/bash
# IboyIndustries Landing Page - Setup & Run Script
# This script automates the setup process

echo "🚀 IboyIndustries Landing Page Setup"
echo "======================================"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js v25+ from nodejs.org"
    exit 1
fi

echo "✅ Node.js found: $(node --version)"
echo ""

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm."
    exit 1
fi

echo "✅ npm found: $(npm --version)"
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Installation failed. Please check the error above."
    exit 1
fi

echo ""
echo "✅ Installation complete!"
echo ""

# Display next steps
echo "🎉 Setup Complete!"
echo ""
echo "Next steps:"
echo "1. Run the development server: npm run dev"
echo "2. Open http://localhost:5173 in your browser"
echo "3. Start editing files to customize"
echo ""
echo "Available commands:"
echo "  npm run dev       - Start development server"
echo "  npm run build     - Build for production"
echo "  npm run preview   - Preview production build"
echo ""
echo "Documentation:"
echo "  📖 QUICKSTART.md    - Quick setup guide"
echo "  📖 README.md        - Full documentation"
echo "  📖 FEATURES.md      - Feature breakdown"
echo "  📖 DEPLOYMENT.md    - Deployment guide"
echo ""
echo "Happy coding! 🚀"
