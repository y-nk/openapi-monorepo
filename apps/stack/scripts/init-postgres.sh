#!/bin/bash
DBS=("app" "stack-auth" "svix")

for db in "${DBS[@]}"; do
  if ! psql -U postgres -lqt | cut -d \| -f 1 | grep -qw ${db}; then
    createdb -U postgres ${db}
  fi
done
