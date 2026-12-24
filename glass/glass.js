/* 捷银ROD api · 按页面分配玻璃垫图 + 生成真实水珠 */
(function () {
  if (window.__gxGlassLoaded) return;
  window.__gxGlassLoaded = true;

  /* u = 图片地址；lift = 该图上的白纱浓度（照片越暗给得越多，用来托住深色文字） */
  var IMG = {
    dash:  { u: "https://aka.doubaocdn.com/s/nILE7jH7I0", lift: .10 }, // 理发店柜台 暖光
    price: { u: "https://aka.doubaocdn.com/s/UbbNoSaXqV", lift: .10 }, // 推子 须刷 须后水
    rank:  { u: "https://aka.doubaocdn.com/s/lxPUrxVySu", lift: .10 }, // 绿色理发椅
    docs:  { u: "https://aka.doubaocdn.com/s/hSGS2Z4V9i", lift: .22 }, // 夜雨栅栏 白玫瑰
    about: { u: "https://aka.doubaocdn.com/s/diJZoBMAMP", lift: .22 }, // 路灯底座 野草
    a:     { u: "https://aka.doubaocdn.com/s/RU56ImUMpg", lift: .24 }, // 湿路面光斑
    b:     { u: "https://aka.doubaocdn.com/s/AH4unv4Nv5", lift: .24 }, // 地砖光斑 长椅
    c:     { u: "https://aka.doubaocdn.com/s/FlQfKYzXtp", lift: .24 }, // 墙边植物 湿路面
    d:     { u: "https://aka.doubaocdn.com/s/rhvsTsu6Lp", lift: .24 }, // 夜街栏杆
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

  /* ---------- 水珠形状（透明水滴：暗边 + 内部透明 + 左上高光 + 底部亮带） ---------- */
  var SVG =
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 54'>" +
    "<defs><radialGradient id='b' cx='42%' cy='34%' r='68%'>" +
    "<stop offset='0' stop-color='#ffffff' stop-opacity='.10'/>" +
    "<stop offset='.58' stop-color='#eef4fb' stop-opacity='.04'/>" +
    "<stop offset='.86' stop-color='#d7e3f2' stop-opacity='.34'/>" +
    "<stop offset='1' stop-color='#b9c9dd' stop-opacity='.52'/></radialGradient></defs>" +
    "<path d='M20 5C23.5 15 36 24 36 34a16 16 0 1 1-32 0C4 24 16.5 15 20 5Z' fill='url(#b)' " +
    "stroke='#4a3a22' stroke-opacity='.34' stroke-width='1.7'/>" +
    "<ellipse cx='14' cy='27' rx='5.2' ry='4.2' fill='#ffffff' fill-opacity='.95'/>" +
    "<ellipse cx='20' cy='45' rx='7.6' ry='3.2' fill='#ffffff' fill-opacity='.58'/></svg>";
  var DROP = 'url("data:image/svg+xml;base64,' + btoa(SVG) + '")';

  /* ---------- 水珠层 ---------- */
  var layer = document.getElementById("gx-drops");
  if (!layer) {
    layer = document.createElement("div");
    layer.id = "gx-drops";
    document.body.appendChild(layer);

    var i, d, w;
    // 缓慢下滑的水珠
    for (i = 0; i < 20; i++) {
      d = document.createElement("div");
      d.className = "gx-drop";
      w = 14 + Math.random() * 12;
      d.style.width = w.toFixed(1) + "px";
      d.style.height = (w * 1.35).toFixed(1) + "px";
      d.style.left = (Math.random() * 97).toFixed(2) + "%";
      d.style.animationDuration = (15 + Math.random() * 16).toFixed(1) + "s";
      d.style.animationDelay = "-" + (Math.random() * 30).toFixed(1) + "s";
      d.style.setProperty("--tail", (40 + Math.random() * 95).toFixed(0) + "px");
      layer.appendChild(d);
    }
    // 挂在屏幕上的静态水珠（数量随宽度）
    var n = Math.max(6, Math.round(window.innerWidth / 150));
    for (i = 0; i < n; i++) {
      d = document.createElement("div");
      d.className = "gx-still";
      w = 9 + Math.random() * 11;
      d.style.width = w.toFixed(1) + "px";
      d.style.height = (w * 1.32).toFixed(1) + "px";
      d.style.left = (Math.random() * 97).toFixed(2) + "%";
      d.style.top = (Math.random() * 88).toFixed(2) + "%";
      d.style.animationDelay = "-" + (Math.random() * 7).toFixed(1) + "s";
      layer.appendChild(d);
    }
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
