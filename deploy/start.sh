#!/bin/bash
# Startet API (Node, 127.0.0.1:3001) und nginx (Port 80) im selben Container.
# Stirbt einer der beiden Prozesse, beendet sich der Container (damit Docker
# neu starten kann statt stillschweigend halb kaputt weiterzulaufen).
set -e

PORT=3001 HOST=127.0.0.1 node /app/api/src/server.js &
API_PID=$!

nginx -g "daemon off;" &
NGINX_PID=$!

wait -n "$API_PID" "$NGINX_PID"
exit $?
