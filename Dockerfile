FROM node:22-slim AS builder

WORKDIR /app

# bcrypt 需要编译工具链
RUN apt-get update && apt-get install -y python3 make g++ \
    && rm -rf /var/lib/apt/lists/*

COPY package*.json ./
RUN npm ci --omit=dev

COPY . .

FROM node:22-slim

WORKDIR /app

COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app . .

ENV NODE_ENV=production

EXPOSE 80

CMD ["node", "server.js"]