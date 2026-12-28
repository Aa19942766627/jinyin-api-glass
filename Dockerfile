# 捷银ROD api · 玻璃水珠版（New API + nginx 注入层）
FROM calciumion/new-api:v1.0.0-rc.53

USER root

# 替换为二次开发后端二进制（福利卡密兑换订阅隔离），前端已内嵌
COPY bin/new-api /new-api
RUN chmod +x /new-api

# 装 nginx（兼容 debian / alpine 两种基础镜像）
RUN if command -v apt-get >/dev/null 2>&1; then \
      apt-get update && \
      apt-get install -y --no-install-recommends nginx wget && \
      rm -rf /var/lib/apt/lists/* ; \
    else \
      apk add --no-cache nginx wget ; \
    fi

COPY nginx/nginx.conf     /etc/nginx/nginx.conf
COPY nginx/site.conf.tpl  /etc/nginx/conf.d/site.conf.tpl
COPY glass/               /usr/share/nginx/glass/
COPY start.sh             /start.sh

RUN chmod +x /start.sh && rm -f /etc/nginx/conf.d/default.conf /etc/nginx/sites-enabled/default

EXPOSE 10000
ENTRYPOINT ["/start.sh"]
