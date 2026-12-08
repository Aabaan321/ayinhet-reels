#!/bin/bash
if ! curl -s -o /dev/null --max-time 3 http://localhost:3123/ ; then
  cd /home/claude/ayinhet && (nohup pnpm next dev -p 3123 > /tmp/next.log 2>&1 &)
  for i in $(seq 1 60); do sleep 2; curl -s -o /dev/null --max-time 3 http://localhost:3123/ && break; done
fi
curl -s -o /dev/null --max-time 120 http://localhost:3123/demos/$1
