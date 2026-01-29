# ---------- Stage 1: Build ----------
FROM node:18-alpine AS builder

WORKDIR /app

# Copy only dependency files first (cache optimization)
COPY package.json package-lock.json ./

RUN npm ci

# Copy source code
COPY . .

# Build the Vite app
RUN npm run build


# ---------- Stage 2: Runtime ----------
FROM nginx:alpine

# Remove default nginx static files
RUN rm -rf /usr/share/nginx/html/*

# Copy built files from builder stage
COPY --from=builder /app/dist /usr/share/nginx/html

# Expose nginx port
EXPOSE 80

# Start nginx
CMD ["nginx", "-g", "daemon off;"]
