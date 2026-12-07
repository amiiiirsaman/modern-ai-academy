# AI Academy - Production Dockerfile
# Multi-stage build for optimized production image

# ========================================
# Stage 1: Build Stage
# ========================================
FROM node:20-alpine AS builder

# Set working directory
WORKDIR /app

# Install dependencies needed for building native modules
RUN apk add --no-cache python3 make g++

# Copy package files
COPY package*.json ./

# Install all dependencies (including devDependencies for build)
RUN npm install

# Copy source code
COPY . .

# Build the application
RUN npm run build

# ========================================
# Stage 2: Production Stage
# ========================================
FROM node:20-alpine AS production

# Set working directory
WORKDIR /app

# Set Node environment to production
ENV NODE_ENV=production

# Create non-root user for security
RUN addgroup -g 1001 -S nodejs && \
    adduser -S nodeuser -u 1001 -G nodejs && \
    chown -R nodeuser:nodejs /app

# Switch to non-root user early
USER nodeuser

# Copy package files
COPY --chown=nodeuser:nodejs package*.json ./

# Install production dependencies plus drizzle-kit for migrations
RUN npm install --omit=dev && \
    npm install drizzle-kit && \
    npm cache clean --force

# Copy built application from builder stage
COPY --chown=nodeuser:nodejs --from=builder /app/dist ./dist

# Copy necessary config files
COPY --chown=nodeuser:nodejs --from=builder /app/drizzle.config.ts ./
COPY --chown=nodeuser:nodejs --from=builder /app/shared ./shared

# SME panel verdicts shown on the admin page review dashboard
COPY --chown=nodeuser:nodejs --from=builder /app/docs/review ./docs/review

# Copy scripts
COPY --chown=nodeuser:nodejs scripts ./scripts

# Expose application port
EXPOSE 5000

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
    CMD wget --no-verbose --tries=1 --spider http://127.0.0.1:5000/api/health || exit 1

# Start the application
CMD ["node", "dist/index.cjs"]
