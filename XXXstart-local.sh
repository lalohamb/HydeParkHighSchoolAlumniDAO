#!/bin/bash

# Start local blockchain and deploy contracts
echo "🚀 Starting Hyde Park Alumni DAO local development environment..."

# Kill any existing hardhat processes
pkill -f "hardhat node" || true

# Start Hardhat node in background
echo "📡 Starting Hardhat local blockchain..."
npx hardhat node &
HARDHAT_PID=$!

# Wait for node to start
sleep 5

# Deploy contracts
echo "🏗️ Deploying contracts..."
npx hardhat run scripts/deploy.js --network localhost

# Update environment variables with deployed addresses
echo "📝 Contract addresses have been logged above."
echo "💡 Update your .env file with the deployed contract addresses if needed."

echo "✅ Local development environment is ready!"
echo "🌐 Blockchain running on http://127.0.0.1:8545"
echo "🔗 Chain ID: 1337"
echo ""
echo "To stop the blockchain, run: kill $HARDHAT_PID"
echo "Or press Ctrl+C to stop this script and the blockchain"

# Keep script running
wait $HARDHAT_PID