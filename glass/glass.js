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
    dash:  { u: "https://aka.doubaocdn.com/s/nILE7jH7I0", lift: .06 }, // 理发店柜台 暖光
    price: { u: "https://aka.doubaocdn.com/s/UbbNoSaXqV", lift: .06 }, // 推子 须刷 须后水
    rank:  { u: "https://aka.doubaocdn.com/s/lxPUrxVySu", lift: .06 }, // 绿色理发椅
    docs:  { u: "https://aka.doubaocdn.com/s/hSGS2Z4V9i", lift: .16 }, // 夜雨栅栏 白玫瑰
    about: { u: "https://aka.doubaocdn.com/s/diJZoBMAMP", lift: .16 }, // 路灯底座 野草
    a:     { u: "https://aka.doubaocdn.com/s/RU56ImUMpg", lift: .18 }, // 湿路面光斑
    b:     { u: "https://aka.doubaocdn.com/s/AH4unv4Nv5", lift: .18 }, // 地砖光斑 长椅
    c:     { u: "https://aka.doubaocdn.com/s/FlQfKYzXtp", lift: .18 }, // 墙边植物 湿路面
    d:     { u: "https://aka.doubaocdn.com/s/rhvsTsu6Lp", lift: .18 }, // 夜街栏杆
    home:  { u: "https://aka.doubaocdn.com/s/uAKuDo1jRL", lift: .74 }  // 首页：书与白玫瑰，重度虚化当两侧氛围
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
    if (++gxTickN % 3 === 0) { try { polishUnits(); } catch (e) {} }
  }
  uiTick();
  setInterval(uiTick, 700);

  /* ---------- 背景音乐（默认进入即播，单曲循环，音量 50%，可手动关） ---------- */
  var MUSIC_SRC = "https://aka.doubaocdn.com/s/ILhQaraYRI";
  (function music() {
    if (!MUSIC_SRC || document.getElementById("gx-music")) return;
    var KEY = "gx_music_off";
    var au = document.createElement("audio");
    au.src = MUSIC_SRC;
    au.loop = true;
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
    au.addEventListener("ended", function () {
      /* 兜底：个别浏览器忽略 loop，播完手动回环 */
      try { au.currentTime = 0; } catch (e) {}
      if (!off()) tryPlay();
    });
    au.addEventListener("play", paint);
    au.addEventListener("pause", function () {
      paint();
      /* 不是我们主动暂停、也不是播完回环 —— 那就是用户用锁屏/控制中心/系统打断了，同样要记住 */
      if (!selfPause && !au.ended) setOff(true);
    });
    au.addEventListener("error", function () { btn.style.display = "none"; });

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
  function syncLayer() { layer.style.opacity = isHome() ? "0" : "1"; }
  syncLayer();

  var last = location.pathname;
  setInterval(function () {
    if (location.pathname !== last) { last = location.pathname; paint(); syncLayer(); }
  }, 400);
})();
