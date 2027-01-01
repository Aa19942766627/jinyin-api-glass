/* 捷银ROD api · 按页面分配玻璃垫图 + 生成真实水珠 */
(function () {
  if (window.__gxGlassLoaded) return;
  window.__gxGlassLoaded = true;

  /* 一次性清理：把上一版强制深色留下的主题设置还原成站点默认的浅色 */
  try {
    if (localStorage.getItem("__gx_theme_restored") !== "1") {
      ["theme", "vite-ui-theme", "ui-theme", "color-scheme", "next-themes"].forEach(function (k) {
        try { localStorage.removeItem(k); } catch (e) {}
      });
      var r = document.documentElement;
      r.classList.remove("dark");
      if (r.getAttribute("data-theme") === "dark") r.removeAttribute("data-theme");
      r.style.colorScheme = "";
      localStorage.setItem("__gx_theme_restored", "1");
    }
  } catch (e) {}

  /* u = 图片地址；lift = 该图上的白纱浓度（照片越暗给得越多，用来托住深色文字） */
  var IMG = {
    dash:  { u: "/__gx/bg-dash.jpg",  lift: .10 }, // 后台：理发店柜台镜子
    price: { u: "/__gx/bg-price.jpg", lift: .10 }, // 定价：推子 须刷 香水瓶
    rank:  { u: "/__gx/bg-rank.jpg",  lift: .10 }, // 榜单：绿色理发椅
    docs:  { u: "/__gx/bg-docs.jpg",  lift: .16 }, // 文档：白玫瑰 冷调
    about: { u: "/__gx/bg-about.jpg", lift: .06 }, // 关于：灯柱底座 野草
    a:     { u: "/__gx/bg-a.jpg",     lift: .18 }, // 兜底：雨夜湿路面金色光斑
    b:     { u: "/__gx/bg-b.jpg",     lift: .18 }, // 兜底：雨夜人行道灯柱水洼
    c:     { u: "/__gx/bg-c.jpg",     lift: .18 }, // 兜底：雨夜街面植物路缘
    d:     { u: "/__gx/bg-d.jpg",     lift: .18 }, // 兜底：雨夜墙边植物石板路
    home:  { u: "/__gx/bg-home.jpg",  lift: .60 }  // 首页：书与白玫瑰，虚化当两侧氛围
  };

  function pick(p) {
    if (p === "/" || p === "") return IMG.home; // 首页海报居中，两侧用同一张照片虚化作氛围
    if (p.indexOf("/pricing") === 0)  return IMG.price;
    if (p.indexOf("/rankings") === 0) return IMG.rank;
    if (p.indexOf("/docs") === 0)     return IMG.docs;
    if (p.indexOf("/about") === 0)    return IMG.about;
    if (p.indexOf("/dashboard") === 0) return IMG.dash;
    var keys = ["a", "b", "c", "d"], n = 0;
    for (var i = 0; i < p.length; i++) n += p.charCodeAt(i);
    return IMG[keys[n % 4]];
  }

  /* ---------- 背景层 ---------- */
  var bg = document.getElementById("gx-bg");
  if (!bg) {
    bg = document.createElement("div");
    bg.id = "gx-bg";
    document.body.appendChild(bg);
  }
  function paint() {
    var it = pick(location.pathname);
    bg.style.opacity = it ? "1" : "0";
    if (it) {
      bg.style.backgroundImage = 'url("' + it.u + '")';
      bg.style.setProperty("--gx-lift", it.lift);
    }
  }
  paint();

  /* ---------- 水珠层：细密挂珠 + 带拖尾的滑珠 + 水流条 ---------- */
  var layer = document.getElementById("gx-drops");
  if (!layer) {
    layer = document.createElement("div");
    layer.id = "gx-drops";
    document.body.appendChild(layer);

    var i, d, w, narrow = window.innerWidth < 640;

    // 小挂珠：铺得密，几乎不动
    var beads = narrow ? 12 : 20;
    for (i = 0; i < beads; i++) {
      d = document.createElement("div");
      d.className = "gx-bead";
      w = 4 + Math.pow(Math.random(), 1.5) * 7;       // 多数偏小，少数偏大
      d.style.width = w.toFixed(1) + "px";
      d.style.height = (w * (0.92 + Math.random() * 0.22)).toFixed(1) + "px";
      d.style.left = (Math.random() * 99).toFixed(2) + "%";
      d.style.top = (Math.random() * 97).toFixed(2) + "%";
      d.style.animationDuration = (11 + Math.random() * 16).toFixed(1) + "s";
      d.style.animationDelay = "-" + (Math.random() * 26).toFixed(1) + "s";
      layer.appendChild(d);
    }

    // 大珠：带长拖尾往下滑
    var drops = narrow ? 5 : 8;
    for (i = 0; i < drops; i++) {
      d = document.createElement("div");
      d.className = "gx-drop";
      w = 9 + Math.pow(Math.random(), 1.25) * 9;
      d.style.width = w.toFixed(1) + "px";
      d.style.height = (w * (1.28 + Math.random() * 0.30)).toFixed(1) + "px";
      d.style.left = (Math.random() * 96).toFixed(2) + "%";
      d.style.animationDuration = (18 + Math.random() * 22).toFixed(1) + "s";
      d.style.animationDelay = "-" + (Math.random() * 40).toFixed(1) + "s";
      d.style.setProperty("--tail", (20 + Math.random() * 32).toFixed(0) + "px");
      layer.appendChild(d);
    }

    // 水流条：细长的水痕慢慢淌
    var worms = narrow ? 3 : 4;
    for (i = 0; i < worms; i++) {
      d = document.createElement("div");
      d.className = "gx-worm";
      d.style.width = (3 + Math.random() * 3).toFixed(1) + "px";
      d.style.height = (60 + Math.random() * 110).toFixed(0) + "px";
      d.style.left = (Math.random() * 98).toFixed(2) + "%";
      d.style.animationDuration = (22 + Math.random() * 26).toFixed(1) + "s";
      d.style.animationDelay = "-" + (Math.random() * 46).toFixed(1) + "s";
      layer.appendChild(d);
    }
  }

  /* ---------- 后台：客户端中文标签 + 代码块折叠 ---------- */
  var CN_TAG = {
    "Cherry Studio": "桌面聊天",
    "AionUI": "桌面客户端",
    "CC Switch": "命令行切换",
    "DeepChat": "桌面智能体",
    "AQBot": "聊天机器人",
    "Lobe Chat 官方示例": "网页聊天 · 站内",
    "AI as Workspace": "AI 工作区 · 站内",
    "AMA 问天": "手机聊天",
    "OpenCat": "苹果客户端"
  };


  function ownText(a) {
    var raw = a.textContent || "";
    var c = a.querySelector(".gx-cn");
    if (c) raw = raw.replace(c.textContent, "");
    return raw.replace(/\s+/g, " ").trim();
  }

  function tagClients() {
    var as = document.querySelectorAll("a");
    for (var i = 0; i < as.length; i++) {
      var a = as[i];
      if (a.querySelector(".gx-cn")) continue;
      var name = ownText(a);
      if (!CN_TAG[name]) continue;
      var sp = document.createElement("span");
      sp.className = "gx-cn";
      sp.textContent = CN_TAG[name];
      a.className += " gx-row";
      var svg = a.querySelector("svg");
      if (svg && svg.parentNode === a) a.insertBefore(sp, svg);
      else a.appendChild(sp);
    }
  }

  function foldOne(p) {
    if (!p) return;
    if (p.dataset.gxOpen === "1") return;
    p.dataset.gxFolded = "1";
    p.classList.add("gx-code-hidden");
  }

  function bindBtn(p) {
    var prev = p.previousElementSibling;
    if (prev && prev.classList && prev.classList.contains("gx-codebtn")) return;
    var b = document.createElement("button");
    b.type = "button";
    b.className = "gx-codebtn";
    b.textContent = p.classList.contains("gx-code-hidden") ? "查看调用示例" : "收起调用示例";
    b.addEventListener("click", function (ev) {
      ev.preventDefault();
      ev.stopPropagation();
      var target = this.nextElementSibling;
      if (!target) return;
      var hid = target.classList.toggle("gx-code-hidden");
      if (hid) target.dataset.gxOpen = "";
      else target.dataset.gxOpen = "1";
      this.textContent = hid ? "查看调用示例" : "收起调用示例";
    });
    p.parentNode.insertBefore(b, p);
  }

  var CODE_RE = /curl[\s\S]{0,24}https?:\/\//i;
  var KEY_RE = /Bearer\s+sk-/i;
  var UI_WORDS = ["路由已启用", "认证已配置", "已选择模型", "推荐操作", "创建 API 密钥", "首个 API 请求", "设置引导"];

  function looksCode(el) {
    var tx = el.textContent || "";
    if (!tx || tx.length > 1100) return false;
    for (var q = 0; q < UI_WORDS.length; q++) { if (tx.indexOf(UI_WORDS[q]) >= 0) return false; }
    return CODE_RE.test(tx) || KEY_RE.test(tx);
  }

  /* 向上扩到“最高仍纯净（只剩这段代码、没有按钮/链接/UI 文案）”的容器 */
  function pickBox(e) {
    var cur = e;
    for (var d = 0; d < 8; d++) {
      var p = cur.parentElement;
      if (!p || p === document.body || p === document.documentElement) break;
      if (p.id === "gx-music") break;
      if (!looksCode(p)) break;
      if (p.querySelector("button, a, input, textarea, select")) break;
      cur = p;
    }
    return cur;
  }

  function foldCode() {
    var boxes = [], els, i;
    els = document.querySelectorAll("pre, code");
    for (i = 0; i < els.length; i++) {
      var el = els[i];
      if (el.closest && el.closest('#gx-call-mask')) continue;
      var box = el.tagName === "PRE" ? el : (el.closest("pre") || el);
      if (boxes.indexOf(box) >= 0) continue;
      var tx = box.textContent || "";
      if (!CODE_RE.test(tx) && !KEY_RE.test(tx) && tx.indexOf("jinyin-api.onrender.com") < 0) continue;
      if (tx.length > 1600) continue;
      boxes.push(pickBox(box));
    }
    /* 兜底：代码不在 pre/code 里时，按“最内层命中 + 向上扩”取整块代码区 */
    els = document.querySelectorAll("div, section, p, article, dd, li");
    for (i = 0; i < els.length; i++) {
      var e = els[i];
      if (!e.isConnected) continue;
      if (e.closest && e.closest('#gx-call-mask')) continue;
      if (e.classList && e.classList.contains("gx-codebtn")) continue;
      if (!looksCode(e)) continue;
      var bx = pickBox(e);
      if (boxes.indexOf(bx) < 0) boxes.push(bx);
    }
    for (i = 0; i < boxes.length; i++) {
      var bx = boxes[i];
      foldOne(bx);
      var pv = bx.previousElementSibling;
      if (pv && pv.classList && pv.classList.contains("gx-codebtn")) {
        pv.textContent = bx.classList.contains("gx-code-hidden") ? "查看调用示例" : "收起调用示例";
      } else {
        bindBtn(bx);
      }
    }
  }

  /* ---------- 死链修补：/docs 在本版前端没有页面 ---------- */
  function fixDocs() {
    var as = document.querySelectorAll('a[href="/docs"], a[href^="/docs?"], a[href$="/docs"]');
    for (var i = 0; i < as.length; i++) {
      var a = as[i];
      if (a.dataset.gxDocs === "1") continue;
      a.dataset.gxDocs = "1";
      a.setAttribute("href", "https://docs.newapi.pro");
      a.setAttribute("target", "_blank");
      a.setAttribute("rel", "noopener noreferrer");
      a.title = "打开 New API 官方文档";
    }
  }

  /* ---------- 后台：隐藏“系统更新失败”这个红点按钮 ---------- */
  function hideUpdateBadge() {
    var bs = document.querySelectorAll("button");
    for (var i = 0; i < bs.length; i++) {
      var b = bs[i];
      if (b.dataset.gxUpd === "1") continue;
      var tx = b.textContent || "";
      if (tx.indexOf("系统更新") >= 0 && tx.indexOf("检查更新失败") >= 0) {
        b.dataset.gxUpd = "1";
        b.style.display = "none";
      }
    }
  }

  /* ---------- 模型广场：一键调用按钮 + 调用信息弹窗 ---------- */
  /* 卡片挂钩点：标题 h3[title]；模型名取 title 属性，新增模型自动适配，不写死。 */
  function gxCardOf(h3) {
    var e = h3;
    for (var k = 0; k < 6 && e; k++) {
      e = e.parentElement;
      if (e && (e.className || '').toString().indexOf('group/card ') >= 0) return e;
    }
    return null;
  }
  function gxModelName(h3) {
    return (h3.getAttribute('title') || (h3.textContent || '').trim()).trim();
  }

  /* 取当前会话的 access_token：先用 cookie 调刷新接口换一张 */
  async function gxFreshToken() {
    try {
      var r = await fetch('/api/user/auth/refresh', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Accept': 'application/json' }
      });
      if (!r.ok) return null;
      var j = await r.json();
      return (j && j.data && j.data.access_token) || null;
    } catch (e) { return null; }
  }

  /* 拉当前用户第一个启用、未过期令牌的明文 key；拿不到返回 null */
  async function gxUserKey(token) {
    if (!token) return null;
    var r = await fetch('/api/token/?p=1&size=20', {
      credentials: 'include',
      headers: { 'Authorization': 'Bearer ' + token, 'Accept': 'application/json' }
    });
    if (!r.ok) return null;
    var j = await r.json();
    var items = (j && j.data && (j.data.items || j.data.records)) || [];
    var now = Date.now() / 1000;
    var ok = null;
    for (var i = 0; i < items.length; i++) {
      var t = items[i];
      if (t.status === 1 && (t.expired_time === -1 || t.expired_time > now)) { ok = t; break; }
    }
    if (!ok) return null;
    var k = await fetch('/api/token/' + ok.id + '/key', {
      method: 'POST',
      credentials: 'include',
      headers: { 'Authorization': 'Bearer ' + token, 'Accept': 'application/json' }
    });
    if (!k.ok) return null;
    var kj = await k.json();
    return (kj && kj.data && kj.data.key) || null;
  }

  function gxCopyText(text, btn) {
    if (btn && btn.disabled) return;
    function done() {
      if (!btn) return;
      var old = btn.textContent;
      btn.textContent = '已复制';
      btn.classList.add('is-done');
      setTimeout(function () { btn.textContent = old; btn.classList.remove('is-done'); }, 1400);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(function () { gxFallbackCopy(text); done(); });
    } else {
      gxFallbackCopy(text); done();
    }
  }
  function gxFallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
  }

  var gxKeyCache = { token: null, key: undefined };

  function gxBuildModal() {
    var mask = document.getElementById('gx-call-mask');
    if (mask) return mask;
    mask = document.createElement('div');
    mask.id = 'gx-call-mask';
    var panel = document.createElement('div');
    panel.id = 'gx-call-panel';
    panel.innerHTML =
      '<div class="gx-call-head"><span class="gx-call-title">调用配置</span>' +
      '<button type="button" class="gx-call-close" aria-label="关闭">\u00d7</button></div>' +
      '<div class="gx-call-body">' +
      '<div class="gx-call-row"><span class="gx-call-label">模型名称</span><code class="gx-call-val" data-field="model"></code><button type="button" class="gx-call-copy" data-copy="model">复制</button></div>' +
      '<div class="gx-call-row"><span class="gx-call-label">接口地址</span><code class="gx-call-val" data-field="base"></code><button type="button" class="gx-call-copy" data-copy="base">复制</button></div>' +
      '<div class="gx-call-row"><span class="gx-call-label">视频端点</span><code class="gx-call-val" data-field="endpoint"></code><button type="button" class="gx-call-copy" data-copy="endpoint">复制</button></div>' +
      '<div class="gx-call-row"><span class="gx-call-label">你的密钥</span><code class="gx-call-val gx-call-key" data-field="key">加载中…</code><button type="button" class="gx-call-copy" data-copy="key">复制</button></div>' +
      '<pre class="gx-call-code" data-field="code"></pre>' +
      '<button type="button" class="gx-call-codecopy" data-copy="code">复制整段调用示例</button>' +
      '</div>';
    mask.appendChild(panel);
    document.body.appendChild(mask);

    mask.addEventListener('click', function (ev) {
      if (ev.target === mask) gxCloseModal();
    });
    panel.addEventListener('click', function (ev) {
      var cp = ev.target.closest('.gx-call-copy, .gx-call-codecopy');
      if (!cp) return;
      ev.stopPropagation();
      var field = cp.getAttribute('data-copy');
      var box = panel.querySelector('[data-field="' + field + '"]');
      if (box) gxCopyText(box.textContent, cp);
    });
    panel.querySelector('.gx-call-close').addEventListener('click', gxCloseModal);
    return mask;
  }

  function gxCloseModal() {
    var mask = document.getElementById('gx-call-mask');
    if (mask) mask.classList.remove('is-open');
  }

  function gxOpenModal(model) {
    var mask = gxBuildModal();
    var origin = location.origin;
    var base = origin + '/v1';
    var endpoint = '/v1/videos';
    var codeTpl =
      'curl -s ' + base + '/videos \\\n' +
      '  -H "Authorization: Bearer <你的密钥>" \\\n' +
      '  -H "Content-Type: application/json" \\\n' +
      "  -d '{\"model\":\"" + model + "\",\"prompt\":\"\",\"seconds\":\"5\",\"ratio\":\"16:9\"}'";

    var set = function (field, val) {
      var el = mask.querySelector('[data-field="' + field + '"]');
      if (el) el.textContent = val;
    };
    set('model', model);
    set('base', base);
    set('endpoint', endpoint);
    set('code', codeTpl);
    mask.classList.add('is-open');

    /* 密钥：懒加载并缓存；未登录/无可用令牌给对应提示 */
    var keyBox = mask.querySelector('[data-field="key"]');
    var keyCopy = mask.querySelector('[data-copy="key"]');
    function paintKey(text, hasKey) {
      keyBox.textContent = text;
      if (keyCopy) {
        keyCopy.disabled = !hasKey;
        keyCopy.classList.toggle('is-off', !hasKey);
      }
      set('code', hasKey ? codeTpl.replace('<你的密钥>', text) : codeTpl);
    }
    if (gxKeyCache.key !== undefined) {
      paintKey(gxKeyCache.key || '未登录，登录后可查看密钥', !!gxKeyCache.key);
      return;
    }
    paintKey('加载中…', false);
    (async function () {
      try {
        if (!gxKeyCache.token) gxKeyCache.token = await gxFreshToken();
        var key = await gxUserKey(gxKeyCache.token);
        gxKeyCache.key = key;
        paintKey(key || (gxKeyCache.token ? '无可用令牌，请到令牌页创建' : '未登录，登录后可查看密钥'), !!key);
      } catch (e) {
        gxKeyCache.key = null;
        paintKey('未登录，登录后可查看密钥', false);
      }
    })();
  }

  function gxInjectCallButtons() {
    var p = location.pathname;
    if (p.indexOf('/pricing') !== 0) return;
    var hs = document.querySelectorAll('h3[title]');
    for (var i = 0; i < hs.length; i++) {
      var h3 = hs[i];
      var card = gxCardOf(h3);
      if (!card) continue;
      if (card.querySelector('.gx-call-btn')) continue;
      var name = gxModelName(h3);
      if (!name) continue;
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'gx-call-btn';
      btn.textContent = '一键调用';
      btn.setAttribute('data-model', name);
      /* 挂到“详情”按钮所在的底部行；找不到就追加到卡片末尾 */
      var detail = null;
      var btns = card.querySelectorAll('button');
      for (var b = 0; b < btns.length; b++) {
        if ((btns[b].textContent || '').trim() === '详情') { detail = btns[b]; break; }
      }
      var host = detail ? detail.parentElement : null;
      if (host) host.appendChild(btn);
      else card.appendChild(btn);
    }
  }

  document.addEventListener('click', function (ev) {
    var b = ev.target.closest('.gx-call-btn');
    if (!b) return;
    ev.preventDefault();
    ev.stopPropagation();
    gxOpenModal(b.getAttribute('data-model'));
  });
  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape') gxCloseModal();
  });

  /* ---------- 找回密码页：说明改走人工 ---------- */
  function forgotTip() {
    var p = location.pathname;
    if (p.indexOf("forgot") < 0 && p.indexOf("reset") < 0) return;
    if (document.getElementById("gx-forgot-tip")) return;
    var f = document.querySelector("form");
    if (!f) return;
    var d = document.createElement("div");
    d.id = "gx-forgot-tip";
    d.textContent = "\u26a0\ufe0f 站内邮件找回暂未开放：直接加客服微信 myiscjf00 重置密码，更快。";
    f.parentNode.insertBefore(d, f.nextSibling);
  }

  /* 积分单位收尾：补齐“积分0.00”缺的空格，并把个别写死“（美元）”的阈值标签标清楚 */
  function polishUnits() {
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    var n, i = 0;
    while ((n = w.nextNode())) {
      if (++i > 2500) break;
      var t = n.nodeValue;
      if (!t) continue;
      if (t.indexOf("积分") >= 0 && /积分(?![\s\u00a0])(?=[\d])/.test(t)) {
        n.nodeValue = t.replace(/积分(?![\s\u00a0])(?=[\d])/g, "积分 ");
      } else if (t.indexOf("预扣") >= 0 && t.indexOf("（美元）") >= 0) {
        n.nodeValue = t.replace("（美元）", "（美元额度）");
      }
    }
  }

  var gxTickN = 0;
  function uiTick() {
    try { tagClients(); } catch (e) {}
    try { foldCode(); } catch (e) {}
    try { adminEntry(); } catch (e) {}
    try { fixDocs(); } catch (e) {}
    try { hideUpdateBadge(); } catch (e) {}
    try { forgotTip(); } catch (e) {}
    try { ensureCard(); } catch (e) {}
    try { injectHomeBlocks(); } catch (e) {}
    try { gxInjectCallButtons(); } catch (e) {}
    if (++gxTickN % 3 === 0) { try { polishUnits(); } catch (e) {} }
  }
  uiTick();
  setInterval(uiTick, 700);

  /* ---------- 背景音乐（默认进入即播，三首轮播循环，音量 50%，可手动关） ---------- */
  var MUSIC_LIST = [
    "/__gx/bgm-battle.mp3",
    "/__gx/bgm-rhyme.mp3",
    "/__gx/bgm-gufeng.mp3"
  ];
  (function music() {
    if (!MUSIC_LIST.length || document.getElementById("gx-music")) return;
    var KEY = "gx_music_off";
    var trackIdx = 0;
    var au = document.createElement("audio");
    au.src = MUSIC_LIST[trackIdx];
    au.loop = false;
    au.volume = 0.5;
    au.preload = "auto";
    au.id = "gx-audio";
    var btn = document.createElement("button");
    btn.id = "gx-music";
    btn.type = "button";
    btn.title = "背景音乐 开 / 关";
    btn.setAttribute("aria-label", "背景音乐 开 / 关");
    btn.innerHTML = '<span class="gx-m-note">\u266a</span><span class="gx-m-pause">\u275a\u275a</span>';
    document.body.appendChild(au);
    document.body.appendChild(btn);

    /* 关闭只对本次访问有效：每次进站都重新默认播放，不写任何持久化存储 */
    try { localStorage.removeItem(KEY); } catch (e) {}
    try { document.cookie = "gx_music_off=; path=/; max-age=0"; } catch (e) {}
    var muted = false;
    function off() { return muted; }
    function setOff(v) { muted = !!v; }
    function paint() { btn.classList.toggle("is-playing", !au.paused); }
    function tryPlay() {
      var pr = au.play();
      if (pr && pr.then) pr.then(paint).catch(function () { paint(); });
    }
    var selfPause = false;
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      if (au.paused) { setOff(false); tryPlay(); }
      else { selfPause = true; au.pause(); selfPause = false; setOff(true); paint(); }
    });
    function playNext() {
      trackIdx = (trackIdx + 1) % MUSIC_LIST.length;
      au.src = MUSIC_LIST[trackIdx];
      if (!off()) tryPlay();
    }
    au.addEventListener("ended", function () {
      /* 一首播完切下一首，末尾回到第一首，三首轮播循环 */
      playNext();
    });
    au.addEventListener("play", function () { errored = 0; paint(); });
    au.addEventListener("pause", function () {
      paint();
      /* 不是我们主动暂停、也不是播完切歌 —— 那就是用户用锁屏/控制中心/系统打断了，同样要记住 */
      if (!selfPause && !au.ended) setOff(true);
    });
    var errored = 0;
    au.addEventListener("error", function () {
      /* 单首加载失败先跳到下一首；全部失败再隐藏按钮 */
      errored += 1;
      if (errored < MUSIC_LIST.length) { playNext(); }
      else { btn.style.display = "none"; }
    });

    /* 先按默认直接起飞；被浏览器自动播放策略拦下时，等第一次交互补播 */
    if (!off()) tryPlay();
    function kick(ev) {
      if (ev && ev.target && ev.target.closest && ev.target.closest("#gx-music")) return;
      document.removeEventListener("pointerdown", kick, true);
      document.removeEventListener("touchstart", kick, true);
      document.removeEventListener("keydown", kick, true);
      if (!off() && au.paused) tryPlay();
    }
    document.addEventListener("pointerdown", kick, true);
    document.addEventListener("touchstart", kick, true);
    document.addEventListener("keydown", kick, true);
  })();

  /* ---------- 主页：新年祝福横幅 + 公告卡片（售后微信）+ 介绍视频 ---------- */
  function injectHomeBlocks() {
    if (!isHome()) {
      var old = document.getElementById("gx-home-blocks");
      if (old && old.parentNode) old.parentNode.removeChild(old);
      return;
    }
    var prose = document.querySelector("main .prose") || document.querySelector(".prose");
    if (!prose) return;
    var host = document.getElementById("gx-home-blocks");
    if (!host) {
      host = document.createElement("div");
      host.id = "gx-home-blocks";
      prose.appendChild(host);
    }
    if (host.dataset.gxReady === "1") return;
    host.dataset.gxReady = "1";
    host.innerHTML =
      '<div class="gx-wish">' +
        '<div class="gx-wish-title">🧧 新岁启封 · 万事顺遂</div>' +
        '<div class="gx-wish-sub">感谢一路相伴，捷银“小灰狼”API 祝你新的一年模型稳、额度足、作品节节高。</div>' +
      '</div>' +
      '<div class="gx-card gx-notice-card">' +
        '<div class="gx-notice-head">📢 站点公告 · 售后联系</div>' +
        '<ul class="gx-notice-list">' +
          '<li>本站为预付费卡密模式：注册不赠送额度，也不提供在线充值；购买卡密后，登录 → 钱包 →「兑换额度」粘贴卡密立即到账。</li>' +
          '<li>1 元 = 1 积分，最低面额 10 元，余额永不过期。</li>' +
          '<li class="gx-notice-contact">售后微信：<b class="gx-wx">myiscjf00</b>' +
            '<button type="button" class="gx-copy-wx" data-copy="myiscjf00">复制微信</button></li>' +
        '</ul>' +
      '</div>' +
      '<div class="gx-card gx-video-card">' +
        '<div class="gx-video-title">视频介绍</div>' +
        '<video class="gx-video" src="/__gx/intro-kefu.mp4" poster="/__gx/poster-intro.jpg" controls loop playsinline preload="metadata"></video>' +
      '</div>';
    var cw = host.querySelector(".gx-copy-wx");
    if (cw) cw.addEventListener("click", function (ev) {
      ev.preventDefault(); ev.stopPropagation();
      gxCopyText(cw.getAttribute("data-copy"), cw);
    });
  }

  /* 登录/注册/找回密码卡片白纱：深色照片上原样式文字几乎看不见 */
  function ensureCard() {
    if (document.querySelector(".gx-login-card")) return;
    var f = document.querySelector("form");
    if (!f) return;
    var card = f;
    for (var k = 0; k < 3 && card && card.parentElement; k++) {
      card = card.parentElement;
      var r = card.getBoundingClientRect();
      if (r.width > 300 && r.width < 760 && r.height > 140) break;
    }
    if (card) card.classList.add("gx-login-card");
  }

  /* ---------- 登录页：超级管理员快捷入口 ---------- */
  function adminEntry() {
    var p = location.pathname;
    if (p.indexOf("login") < 0 && p.indexOf("sign-in") < 0 && p.indexOf("signin") < 0) {
      var old = document.getElementById("gx-admin-box");
      if (old && old.parentNode) old.parentNode.removeChild(old);
      return;
    }
    if (document.getElementById("gx-admin-box")) return;
    var pwd = document.querySelector('input[type="password"]');
    if (!pwd) return;
    var form = pwd.closest("form");
    var host = form || pwd.parentElement;
    if (!host) return;
    var box = document.createElement("div");
    box.id = "gx-admin-box";
    box.innerHTML = '<button type="button" id="gx-admin-btn">\u26a1 超级管理员登录</button>' +
      '<div class="gx-admin-tip">点一下自动填管理员账号 root，你只输密码就行</div>';
    if (form) host.appendChild(box);
    else host.parentNode.insertBefore(box, host.nextSibling);
    ensureCard();
    var b = box.querySelector("#gx-admin-btn");
    b.addEventListener("click", function (ev) {
      ev.preventDefault();
      ev.stopPropagation();
      var u = document.querySelector('input[name="username"]') ||
        document.querySelector('input[autocomplete="username"]') ||
        document.querySelector('input[type="text"]');
      if (u) {
        var setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value").set;
        setter.call(u, "root");
        u.dispatchEvent(new Event("input", { bubbles: true }));
        u.dispatchEvent(new Event("change", { bubbles: true }));
      }
      try { pwd.focus(); } catch (e) {}
      box.querySelector(".gx-admin-tip").textContent = "账号已填好 root，输入密码或验证码后直接登录";
      b.classList.add("is-done");
    });
  }

  /* ---------- SPA 路由变化时换图 ---------- */
  function isHome() {
    var p = location.pathname;
    return p === "/" || p === "" || p === "/index.html";
  }
  function syncLayer() { layer.style.opacity = "1"; }
  syncLayer();

  var last = location.pathname;
  setInterval(function () {
    if (location.pathname !== last) { last = location.pathname; paint(); syncLayer(); }
  }, 400);
})();
