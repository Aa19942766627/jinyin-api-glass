# 捷银ROD api · 全站玻璃水珠皮肤

给整套 New API 前台（控制台 / 模型广场 / 排行榜 / 文档 / 关于 / 令牌 / 钱包 / 日志…）统一铺一层：
**每个页面一张专属照片当垫图 + 磨砂玻璃卡片 + 真实水滴沿玻璃滑落**。

首页（`/`）保持原来的整页海报，不叠加。

---

## 页面对应哪张图

| 页面 | 垫图 | 文件里变量 |
|---|---|---|
| `/dashboard` 控制台 | 理发店柜台暖光 | `dash` |
| `/pricing` 模型广场 | 推子 / 须刷 / 须后水 | `price` |
| `/rankings` 排行榜 | 绿色理发椅 | `rank` |
| `/docs` 文档 | 夜雨栅栏白玫瑰 | `docs` |
| `/about` 关于 | 路灯底座野草 | `about` |
| 其余页面（令牌/钱包/日志/设置…） | 四张夜雨图按路径自动轮换 | `a` `b` `c` `d` |

改图只需要改 `glass/glass.js` 顶部 `IMG` 里的 4 个 URL，不需要重新构建图片。

---

## 原理

New API 的前台是编译进二进制的单页应用，后台设置改不了它的背景。
所以本镜像在官方镜像外面套了一层 nginx：

```
浏览器 → nginx($PORT) → 注入 glass.css / glass.js 到 </head>
                      → 反代 127.0.0.1:13000 的 new-api
```

- `glass.css`：背景层（照片 + 模糊 + 压暗）、玻璃卡片、水珠形状与滑落动画
- `glass.js`：按当前路由选图、生成 20 颗滑动水珠 + 10 颗静态挂珠

数据、环境变量、SQL_DSN 完全沿用原服务，镜像里没有任何业务改动。

---

## 部署（Render）

Render 不允许把已经用镜像跑起来的服务改成"从仓库构建"，所以只能新建一个服务再切过来。

1. 把本目录推到 GitHub 仓库（公开或私有均可，Render 需要授权该仓库）
2. Render → New → Web Service → 连这个仓库 → Runtime 选 **Docker**
3. 环境变量照抄原来那个服务：`SQL_DSN`、`SESSION_SECRET`、`TZ=Asia/Shanghai`、`GIN_MODE=release`、`PORT=10000`
4. Health Check Path 填 `/api/status`
5. 部署成功后先用新域名登录测试
6. 确认没问题 → 删掉旧服务 → 把新服务改名 `jinyin-api`（子域名可复用回 `jinyin-api.onrender.com`）
7. 更新 UptimeRobot 里 12 条监控的地址

> ⚠️ Render 免费额度是**整个账号共享 750 小时/月**。新旧两个服务同时跑会超（2×720=1440），
> 所以第 6 步的删除不能拖太久，或者先删旧服务再建新服务。

---

## 本地改样式

- `glass/glass.css` 里可调：`#gx-bg` 的 `blur()` / `brightness()`、卡片 `rgba(255,255,255,.46)`
  （数字越大越白、照片越淡）、`.gx-drop` 的尺寸与阴影
- 水珠速度：`glass.js` 里 `animationDuration` 15–31s、`animationDelay` 负值用于打散初始位置
- 水珠数量：`for (i = 0; i < 20; i++)`

改完直接重新部署即可（不需要重新出图）。
