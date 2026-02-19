#!/bin/bash
# Simple Deploy Script for Idunworks.com (no rsync, no PM2 dependency)
# Uses tar+scp for file transfer, direct node for startup

set -e

# Configuration
REMOTE_USER="tibbe"
REMOTE_HOST="hostup-vps"
REMOTE_PATH="/opt/idunworks.com"
PORT=3002

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
BLUE='\033[0;34m'
NC='\033[0m'

log_info() { echo -e "${BLUE}ℹ️ $1${NC}"; }
log_success() { echo -e "${GREEN}✅ $1${NC}"; }
log_error() { echo -e "${RED}❌ $1${NC}"; }

echo ""
log_info "🚀 Starting Simple Deploy to ${REMOTE_HOST}..."

# Build
log_info "Building Next.js application..."
npm run build
log_success "Build completed"

# Check standalone output
if [ ! -d ".next/standalone" ]; then
    log_error "Standalone build not found! Check next.config.js"
    exit 1
fi

# Create deployment package
log_info "Creating deployment package..."
tar -czf deploy-package.tar.gz .next/standalone .next/static public
log_success "Package created"

# Upload to server
log_info "Uploading to server..."
scp deploy-package.tar.gz ${REMOTE_USER}@${REMOTE_HOST}:/tmp/
log_success "Upload complete"

# Deploy on server
log_info "Deploying on server..."
ssh ${REMOTE_USER}@${REMOTE_HOST} << ENDSSH
# Create directory if needed
mkdir -p ${REMOTE_PATH}
cd ${REMOTE_PATH}

# Kill existing process
pkill -f "server.js" 2>/dev/null || true
sleep 2

# Backup existing (if any)
[ -f "server.js" ] && rm -f server.js package.json
[ -d ".next" ] && rm -rf .next
[ -d "public" ] && rm -rf public

# Extract new version
tar -xzf /tmp/deploy-package.tar.gz
cp -r .next/standalone/* ./
[ -d ".next/static" ] || mkdir -p .next/static
cp -r .next/static/* .next/static/ 2>/dev/null || true
rm -f /tmp/deploy-package.tar.gz

# Start server in background
nohup node server.js > server.log 2>&1 &
sleep 3

# Check if it's running
if pgrep -f "server.js" > /dev/null; then
    echo "✅ Server started successfully on port ${PORT}"
    echo "Process: \$(pgrep -f server.js)"
else
    echo "❌ Server failed to start"
    tail -5 server.log
    exit 1
fi
ENDSSH

# Cleanup
rm -f deploy-package.tar.gz

echo ""
log_success "🎉 Deployment complete!"
log_info "Site: http://idunworks.com"
log_info "Port: ${PORT}"
log_info "Check status: ssh ${REMOTE_USER}@${REMOTE_HOST} 'cd ${REMOTE_PATH} && tail -10 server.log'"
echo ""