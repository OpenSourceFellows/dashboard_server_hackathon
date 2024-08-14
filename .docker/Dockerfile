FROM node:20-alpine

# This will install pnpm (https://nodejs.org/api/corepack.html)
RUN corepack enable

ARG WORKDIR=/amplify_server
WORKDIR ${WORKDIR}

# Adding package.json first will cache our dependencies so
# that they do not have to be re-installed when the image rebuilds
ADD package.json   ${WORKDIR}
ADD pnpm-lock.yaml ${WORKDIR}

# Install dependencies
RUN pnpm install

# Set up git
RUN apk add git
COPY git-config.txt .

# Anything that runs on container start
# COPY scripts/init-dev.sh .

EXPOSE 5000
