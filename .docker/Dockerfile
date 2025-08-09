FROM node:23-alpine3.22

ARG WORKDIR=/app
WORKDIR ${WORKDIR}

# This will install pnpm (https://nodejs.org/api/corepack.html)

# Install git
RUN apk add --no-cache git

RUN export COREPACK_ENABLE_AUTO_PIN=0
RUN corepack enable
RUN corepack use pnpm@*

# Install other tooling
RUN apk add bash

# Add any scripts needed for image building
RUN pwd
COPY scripts/ scripts/

# Install git in container for easier development,
# then set user's info from .gitconfig
RUN apk add --no-cache git
COPY .gitconfig .
RUN sh scripts/git-configuration.sh

# Adding package.json first will cache our dependencies so
# that they do not have to be re-installed when the image rebuilds.
# We also do not want to copy over any node_modules because it can be
# very large and OS-dependent.
COPY package.json   .
COPY pnpm-lock.yaml .

RUN pnpm install

# Finally, copy the rest of the directory over
COPY . .

RUN pnpm install --frozen-lockfile

EXPOSE 5000
