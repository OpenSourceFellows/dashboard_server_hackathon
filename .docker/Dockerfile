FROM node:22-alpine

# This will install pnpm (https://nodejs.org/api/corepack.html)

# Install git
RUN apk add --no-cache git

RUN export COREPACK_ENABLE_AUTO_PIN=0
RUN corepack enable
RUN corepack use pnpm@*

ARG WORKDIR=/amplify_server
WORKDIR ${WORKDIR}

# Adding package.json first will cache our dependencies so
# that they do not have to be re-installed when the image rebuilds
ADD package.json   ${WORKDIR}
ADD pnpm-lock.yaml ${WORKDIR}

RUN pnpm install --frozen-lockfile

EXPOSE 5000
