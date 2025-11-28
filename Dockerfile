FROM node:20-slim

# Install pnpm
RUN npm install -g pnpm

# Install system dependencies for Expo
RUN apt-get update && apt-get install -y \
    git \
    curl \
    && rm -rf /var/lib/apt/lists/*

# Set working directory
WORKDIR /app

# Copy package files
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./

# Install dependencies
RUN pnpm install --frozen-lockfile

# Copy project files
COPY . .

# Expose Expo and Metro ports
EXPOSE 8081 19000 19001 19002

# Start Expo
CMD ["pnpm", "start", "--tunnel"]

