FROM node:24-alpine AS dependencies
ENV COREPACK_NPM_REGISTRY=https://registry.npmjs.org \
    pnpm_config_registry=https://registry.npmjs.org
RUN corepack enable && mkdir /app && chown node:node /app
WORKDIR /app
USER node
COPY --chown=node:node package.json pnpm-lock.yaml pnpm-workspace.yaml ./

FROM dependencies AS build
RUN pnpm install --frozen-lockfile
COPY --chown=node:node . .
RUN pnpm run build

FROM dependencies AS production-dependencies
RUN pnpm install --frozen-lockfile --prod

FROM node:24-alpine AS production
ENV NODE_ENV=production \
    HOST=0.0.0.0 \
    PORT=8080
WORKDIR /app
COPY package.json ./
COPY --from=production-dependencies /app/node_modules ./node_modules
COPY --from=build /app/build ./build
USER node
EXPOSE 8080
CMD ["./node_modules/.bin/react-router-serve", "./build/server/index.js"]