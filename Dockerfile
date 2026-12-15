FROM node:20-alpine

WORKDIR /app

# Copy dependency files
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy project source
COPY . .

# Build Next.js application
RUN npm run build

# Application port
EXPOSE 3000

# Production environment
ENV NODE_ENV=production

# Start Next.js server
CMD ["npm", "run", "start"]

