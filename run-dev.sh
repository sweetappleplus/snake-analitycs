#!/bin/bash
docker-compose up -d --build
docker exec -i nimbus-analytics-backend_nodejs bash -c 'npm install'
docker exec -i nimbus-analytics-backend_nodejs bash -c 'npm run start:dev'
