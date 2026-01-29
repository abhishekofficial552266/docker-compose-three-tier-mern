# Use lightweight Node image
FROM node:18-alpine

# Set working directory
WORKDIR /app

# Copy only dependency files first (better cache)
COPY package.json package-lock.json ./

# Install only production dependencies
RUN npm ci --only=production

# Copy application source code (includes db/, routes/, server.js)
COPY . .

# Expose backend port
EXPOSE 5050

# Start backend directly
CMD ["node", "server.js"]

