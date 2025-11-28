# Docker Setup for WakeForge

This guide explains how to run WakeForge Expo development server in Docker.

## Prerequisites

- Docker and Docker Compose installed
- Docker daemon running

## Quick Start

### Option 1: Using the start script (Recommended)

```bash
./docker-start.sh
```

### Option 2: Using Docker Compose directly

```bash
# Build and start
docker-compose -f docker-compose.dev.yml up --build

# Or in detached mode
docker-compose -f docker-compose.dev.yml up -d --build
```

## Accessing Expo

Once the container is running:

1. **For Android Emulator/Device:**
   - Make sure your device/emulator is on the same network
   - Use the IP address shown in Expo output (usually `exp://192.168.x.x:8081`)
   - Or scan the QR code with Expo Go app

2. **For Web:**
   - Open `http://localhost:19006` in your browser

3. **For iOS Simulator (macOS only):**
   - Press `i` in the Expo terminal to open iOS simulator

## Hot Reload

Hot reload works automatically! Changes to your code will be reflected immediately in the app.

## Stopping the Container

```bash
# Stop containers
docker-compose -f docker-compose.dev.yml down

# Stop and remove volumes (clean slate)
docker-compose -f docker-compose.dev.yml down -v
```

## Viewing Logs

```bash
# View logs
docker-compose -f docker-compose.dev.yml logs -f

# View logs for specific service
docker-compose -f docker-compose.dev.yml logs -f expo
```

## Running Commands Inside Container

```bash
# Execute commands in running container
docker-compose -f docker-compose.dev.yml exec expo bash

# Run specific commands
docker-compose -f docker-compose.dev.yml exec expo pnpm install
docker-compose -f docker-compose.dev.yml exec expo pnpm lint
```

## Troubleshooting

### Port Already in Use

If ports 8081, 19000-19002 are already in use:

1. Stop any local Expo processes: `pkill -f "expo start"`
2. Or modify ports in `docker-compose.dev.yml`

### Hot Reload Not Working

1. Ensure volumes are properly mounted (check `docker-compose.dev.yml`)
2. Restart the container: `docker-compose -f docker-compose.dev.yml restart`

### Cannot Connect to Expo

1. Check that ports are exposed: `docker ps` should show port mappings
2. Ensure your device/emulator is on the same network
3. Try using `--tunnel` mode (modify CMD in Dockerfile.dev)

### Metro Bundler Issues

```bash
# Clear Metro cache
docker-compose -f docker-compose.dev.yml exec expo pnpm start --clear

# Or rebuild container
docker-compose -f docker-compose.dev.yml up --build --force-recreate
```

## Network Configuration

The Docker setup uses a bridge network. If you need to connect from a different network:

1. Use `--tunnel` mode in Expo (slower but works across networks)
2. Or configure Docker network settings in `docker-compose.dev.yml`

## Development Workflow

1. Start Docker containers: `./docker-start.sh`
2. Make changes to your code (hot reload works automatically)
3. View changes in Expo Go app or simulator
4. Stop containers when done: `docker-compose -f docker-compose.dev.yml down`

## Notes

- The `node_modules` directory is excluded from volume mount to avoid conflicts
- The `.expo` directory is also excluded to prevent cache issues
- All source code changes are reflected immediately via volume mounting

