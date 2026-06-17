# syntax=docker/dockerfile:1

FROM oven/bun:1 AS runtime

WORKDIR /app

ARG NODE_ENV=development
ENV NODE_ENV=${NODE_ENV}

# Bun runs TypeScript directly. This image can host a React TypeScript
# frontend and a TypeScript backend once package.json scripts are added.
COPY . .

RUN if [ -f package.json ]; then \
      if [ -f bun.lock ] || [ -f bun.lockb ]; then \
        bun install --frozen-lockfile; \
      else \
        bun install; \
      fi; \
    fi

EXPOSE 3000 3001

CMD ["sh", "-lc", "if [ -f package.json ] && bun -e 'const p=require(\"./package.json\");process.exit(p.scripts?.start?0:1)'; then bun run start; else echo 'Bun TypeScript runtime is ready. Add package.json with a start script.' && tail -f /dev/null; fi"]
