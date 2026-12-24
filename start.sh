#!/bin/sh
set -e

# 找 new-api 可执行文件（不同版本分别叫 new-api / one-api）
BIN=/new-api
[ -x "$BIN" ] || BIN=/one-api

INNER_PORT=13000
OUTER_PORT="${PORT:-10000}"

# 把对外端口写进 nginx 配置（Render 只转发到 $PORT）
sed "s/__PORT__/${OUTER_PORT}/g" /etc/nginx/conf.d/site.conf.tpl > /etc/nginx/conf.d/site.conf

# new-api 监听内网端口，由 nginx 反代并注入玻璃层
PORT=$INNER_PORT "$BIN" &
APP_PID=$!

# 等后端起来
i=0
while [ $i -lt 60 ]; do
  if wget -q -O /dev/null "http://127.0.0.1:${INNER_PORT}/api/status" 2>/dev/null; then break; fi
  i=$((i+1)); sleep 1
done

trap "kill $APP_PID 2>/dev/null" TERM INT
exec nginx -g 'daemon off;'
