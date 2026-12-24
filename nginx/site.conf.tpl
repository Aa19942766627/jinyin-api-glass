server {
  listen __PORT__ default_server;
  server_name _;

  proxy_read_timeout 300s;
  proxy_send_timeout 300s;
  proxy_connect_timeout 30s;

  # 玻璃层静态文件
  location /__gx/ {
    alias /usr/share/nginx/glass/;
    expires 1h;
    add_header Cache-Control "public, max-age=3600";
  }

  location / {
    proxy_pass http://127.0.0.1:13000;
    proxy_http_version 1.1;
    proxy_set_header Host              $host;
    proxy_set_header X-Real-IP         $remote_addr;
    proxy_set_header X-Forwarded-For   $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
    proxy_set_header Upgrade           $http_upgrade;
    proxy_set_header Connection        "upgrade";
    proxy_buffering off;
    proxy_cache off;
    proxy_set_header Accept-Encoding "";

    # 在 </head> 前插入玻璃层样式与脚本
    sub_filter '</head>' '<link rel="stylesheet" href="/__gx/glass.css"><script src="/__gx/glass.js" defer></script></head>';
    sub_filter_once on;
    sub_filter_types text/html;
  }
}
