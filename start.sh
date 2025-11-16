#!/bin/bash

# Espoo Business Advisor - Start Script

echo "Starting Espoo Business Advisor..."

# Install dependencies if node_modules doesn't exist
if [ ! -d "node_modules" ]; then
  echo "Installing dependencies..."
  npm install
fi

# Start the development server
echo "Starting development server..."
npm run dev
