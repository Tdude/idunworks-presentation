FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production=false

# Copy the rest of the application
COPY . .

# Expose the port
EXPOSE 3000

# Development command (overridden by docker-compose)
CMD ["npm", "run", "dev"]