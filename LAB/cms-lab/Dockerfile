# Use official lightweight Node.js LTS base image
FROM node:20-alpine

# Set working directory inside the container
WORKDIR /app

# Copy dependency manifests first for Docker layer caching
COPY package*.json ./

# Install production dependencies inside the image
RUN npm install --omit=dev

# Copy application source code
COPY . .

# Configure application port and persistent data directory
ENV PORT=3000
ENV DATA_DIR=/app/data

# Ensure mount target directory exists inside the container
RUN mkdir -p /app/data

# Expose the container application port
EXPOSE 3000

# Start the CMS application
CMD ["node", "app.js"]
