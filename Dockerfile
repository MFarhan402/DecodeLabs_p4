# ─────────────────────────────────────────────────────────────────────────────
# DecodeLabs Project 4 — Dockerfile
# Containerizes the Node.js HTTP server application.
#
# Build:  docker build -t decodelabs-p4 .
# Run:    docker run -p 3000:3000 decodelabs-p4
# Visit:  http://localhost:3000
# ─────────────────────────────────────────────────────────────────────────────

# Stage 1: Use official lightweight Node.js 20 Alpine image as base
FROM node:20-alpine

# Set a label for the image
LABEL maintainer="DecodeLabs Intern"
LABEL description="DecodeLabs Project 4 - Containerization with Docker"
LABEL version="1.0.0"

# Set the working directory inside the container
WORKDIR /app

# Copy package files first (for Docker layer caching optimization)
COPY package*.json ./

# Install only production dependencies
RUN npm install --omit=dev

# Copy the rest of the application source code
COPY src/ ./src/

# Expose the port the app runs on
EXPOSE 3000

# Set environment variable for production
ENV NODE_ENV=production
ENV PORT=3000

# Add a health check so Docker knows if the container is healthy
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://localhost:3000/health || exit 1

# Command to run the application
CMD ["node", "src/index.js"]
