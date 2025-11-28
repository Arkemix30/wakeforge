#!/bin/bash

# Script to start Expo in Docker with proper setup

set -e

echo "🐳 Starting WakeForge Expo in Docker..."

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker is not running. Please start Docker and try again."
    exit 1
fi

# Build and start containers
echo "📦 Building Docker image..."
docker-compose -f docker-compose.dev.yml build

echo "🚀 Starting Expo dev server..."
docker-compose -f docker-compose.dev.yml up

