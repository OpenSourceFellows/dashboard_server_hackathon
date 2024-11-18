FROM node:20-alpine

# This will install pnpm (https://nodejs.org/api/corepack.html)
RUN corepack enable
RUN corepack use pnpm@*

ARG WORKDIR=/grant_seeker_server
WORKDIR ${WORKDIR}

# Adding package.json first will cache our dependencies so
# that they do not have to be re-installed when the image rebuilds
ADD package.json   ${WORKDIR}
ADD pnpm-lock.yaml ${WORKDIR}

EXPOSE 6000
