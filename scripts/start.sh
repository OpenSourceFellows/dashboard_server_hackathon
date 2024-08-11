#! /bin/bash

echo "Setting up container..."

echo "1/2: Spinning up container..."
docker compose -f .docker/docker-compose.yml up -d

echo "2/2: Entering container..."
docker exec -it amplify_server /bin/sh
