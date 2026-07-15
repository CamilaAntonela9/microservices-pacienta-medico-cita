FROM oven/bun:1

WORKDIR /app

COPY package.json .
COPY bun.lock .

RUN bun install

COPY . .

CMD ["bun", "run", "index.ts"]