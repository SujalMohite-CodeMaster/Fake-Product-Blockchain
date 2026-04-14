#!/bin/bash
# Quick Setup Script for Fake Product Blockchain

echo "================================"
echo "Fake Product Blockchain Setup"
echo "================================"
echo ""

echo "Step 1: Installing dependencies..."
npm install
echo "✓ Dependencies installed"
echo ""

echo "Step 2: Compiling smart contract..."
truffle compile
echo "✓ Smart contract compiled"
echo ""

echo "Step 3: Migration ready"
echo "❗ IMPORTANT:"
echo "   1. Start Ganache CLI or GUI on port 7545"
echo "   2. Run: truffle migrate --network development"
echo "   3. Copy contract address to src/js/app.js"
echo "   4. Run: cd src && npx live-server"
echo ""

echo "Setup complete! Follow the steps above to continue."
