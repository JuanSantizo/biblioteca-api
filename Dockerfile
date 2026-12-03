FROM node:26-alpine

WORKDIR /app

COPY --chown=node:node package*.json ./
RUN npm ci --no-audit --no-fund

COPY --chown=node:node . .
RUN chown -R node:node /app

EXPOSE 3000

USER node

CMD ["npm", "start"]
