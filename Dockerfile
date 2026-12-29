FROM node:26.15.1-trixie-slim

WORKDIR /app

ENV PLAYWRIGHT_BROWSERS_PATH=/ms-playwright

COPY package.json package-lock.json ./

RUN npm ci --include=dev \
    && npx playwright install --with-deps --only-shell chromium \
    && rm -rf /var/lib/apt/lists/* \
    && npm cache clean --force

COPY playwright.config.ts tsconfig.json ./
COPY lib/ ./lib/
COPY tests/ ./tests/

RUN chown node:node /app

USER node

CMD ["npm", "test", "--", "--project=chromium"]
