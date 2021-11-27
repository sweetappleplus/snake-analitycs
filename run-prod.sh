#!/bin/bash
docker-compose up -d --build
docker exec -i nimbus-analytics-backend_nodejs bash -c 'npm install'
docker exec -i nimbus-analytics-backend_nodejs bash -c 'npm run build'
docker exec -i nimbus-analytics-backend_nodejs bash -c 'npm run pm2:stop && npm run pm2:start'
