/* ===== GIAO DIỆN: Phật giáo (vàng) – tiếng mõ gõ đều đến khi bấm làm bài =====
   Cách dùng: tải file này lên GitHub (trang ngoài cùng của kho), giữ tên giaodien.js.
   Muốn đổi giao diện khác: tải file giaodien.js của giao diện đó lên để ghi đè. */
(function () {
  var css = "/* ===== Giao diện Phật giáo (vàng) – thay 2 dòng phat trong index.html để tắt ===== */\n:root {\n  color-scheme: light;\n  --nen: #fbf1d9;\n  --the: rgba(255, 251, 240, .9);\n  --chu: #4a3415;\n  --phu: #7d6236;\n  --vien: #ead39a;\n  --chinh: #9a6b0f;\n  --chinh-nhat: rgba(255, 246, 222, .8);\n  --vang: #c8911f;\n  --vang-dam: #9a6b0f;\n  --nau: #6b3f12;\n}\n\nbody {\n  background: linear-gradient(180deg, #f6dd9a 0%, #fbeccb 40%, #fff8ea 100%) fixed;\n  color: var(--chu);\n}\n\n/* --- Nền: hào quang và hoa văn sen --- */\n.phat-nen { position: fixed; inset: 0; z-index: -1; pointer-events: none; }\n.phat-nen svg { width: 100%; height: 100%; display: block; }\n\nheader.dau, main.khung { position: relative; z-index: 2; }\nheader.dau {\n  background: linear-gradient(180deg, rgba(255, 248, 228, .85), rgba(255, 241, 205, .7));\n  border-bottom: 2px solid var(--vang);\n  box-shadow: 0 2px 0 rgba(255, 255, 255, .6);\n}\nheader.dau h1 { color: var(--nau); }\nheader.dau p { color: var(--vang-dam); }\n\nmain.khung {\n  background: rgba(255, 252, 244, .45);\n  border-left: 1px solid rgba(200, 145, 31, .25);\n  border-right: 1px solid rgba(200, 145, 31, .25);\n  padding-bottom: 90px;\n}\n\n/* --- Tượng Phật ở đầu nội dung --- */\n.phat-tuong {\n  display: flex; align-items: flex-end; justify-content: center;\n  gap: 18px; margin: 18px 0 6px;\n}\n.phat-tuong .tuong { width: 170px; flex: none; }\n.phat-tuong .sen-nho { width: 70px; flex: none; margin-bottom: 6px; }\n.phat-tuong svg { display: block; width: 100%; height: auto; }\n.phat-tuong .tuong svg { filter: drop-shadow(0 6px 10px rgba(154, 107, 15, .3)); }\n\n.o-so { background: rgba(255, 252, 244, .95); border-color: var(--vien); box-shadow: 0 4px 14px rgba(154, 107, 15, .08); }\n.o-so b { color: var(--vang-dam); }\n.o-so span { color: var(--phu); }\n\n.luu-y { background: rgba(255, 246, 222, .85); border: 1px solid var(--vien); color: var(--chu); }\n.luu-y a { color: var(--vang-dam); }\n\n.tim { background: rgba(255, 252, 244, .95); border-color: var(--vien); color: var(--chu); }\n.tim:focus { outline: 2px solid var(--vang); outline-offset: 1px; }\n\n.ds-bai a { background: var(--the); border-color: var(--vien); box-shadow: 0 3px 12px rgba(154, 107, 15, .07); }\n.ds-bai a:hover { border-color: var(--vang); }\n.so-tt { background: linear-gradient(180deg, #f7d77a, #c8911f); color: #4a3415; }\n.ten-bai strong { color: var(--vang-dam); }\n.nut-lam {\n  background: linear-gradient(180deg, #b07d16, #8a5d0b); color: #fff;\n  border-radius: 999px; padding: 7px 16px;\n  box-shadow: 0 3px 8px rgba(138, 93, 11, .35);\n}\n\nfooter { color: var(--phu); position: relative; z-index: 3; }\n\n/* --- Tràng hạt quanh logo --- */\n.phat-trang-hat {\n  position: relative; width: 84px; height: 100px; flex: none;\n  display: grid; place-items: start center;\n  margin: -6px -6px -20px -10px;\n}\n.phat-trang-hat svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }\n.phat-trang-hat .logo { position: relative; z-index: 1; margin-top: 21px; box-shadow: 0 2px 6px rgba(107, 63, 18, .3); }\n\n/* --- Hoa sen trên đầu trang --- */\n.phat-sen-dau { margin-left: auto; width: 230px; max-width: 46%; flex: none; }\n.phat-sen-dau svg { display: block; width: 100%; height: auto; }\n\n/* --- Hoa sen hai bên --- */\n.phat-ben {\n  position: fixed; bottom: 26px; width: 150px;\n  z-index: 2; pointer-events: none;\n}\n.phat-ben svg { display: block; width: 100%; height: auto; filter: drop-shadow(0 4px 6px rgba(154, 107, 15, .2)); }\n.phat-trai { left: calc(50% - 430px - 180px); }\n.phat-phai { right: calc(50% - 430px - 180px); }\n\n.phat-cuoi { display: none; }\n@media (max-width: 1220px) {\n  .phat-ben { display: none; }\n  .phat-cuoi { display: flex; justify-content: center; gap: 30px; margin: 0 0 8px; }\n  .phat-cuoi svg { width: 90px; height: auto; }\n  main.khung { padding-bottom: 60px; }\n}\n\n/* --- Mặt hồ sen dưới chân trang --- */\n.phat-ho {\n  position: fixed; left: 0; right: 0; bottom: 0; height: 70px;\n  z-index: 1; pointer-events: none;\n}\n.phat-ho svg { display: block; width: 100%; height: 100%; }\n\n/* --- Đốm sáng vàng bay lên --- */\n.anh-sang {\n  position: fixed; bottom: -12px; z-index: 30;\n  border-radius: 50%;\n  background: radial-gradient(circle, #fff6cf 0%, #f2c65c 55%, rgba(242, 198, 92, 0) 72%);\n  pointer-events: none;\n  animation-name: bay-len; animation-timing-function: ease-in-out;\n  animation-iteration-count: infinite;\n}\n@keyframes bay-len {\n  0%   { transform: translate(0, 0); opacity: 0; }\n  15%  { opacity: 1; }\n  50%  { transform: translate(14px, -50vh); }\n  85%  { opacity: .8; }\n  100% { transform: translate(-8px, -104vh); opacity: 0; }\n}\n\n@media (max-width: 520px) {\n  .phat-sen-dau { width: 120px; }\n  .phat-tuong .tuong { width: 130px; }\n  .phat-tuong .sen-nho { width: 48px; }\n  .phat-tuong { gap: 8px; }\n}\n@media (prefers-reduced-motion: reduce) { .anh-sang { display: none; } }\n\n/* --- Khối bài tập theo kỹ năng: tông vàng sen --- */\n:root {\n  --khoi-nen: linear-gradient(90deg, #fff6dc 0%, #f8e2a2 45%, #ecc566 100%);\n  --khoi-chu: #6b3f12;\n  --khoi-vien: #e3c06a;\n  --khoi-nut: rgba(255, 251, 240, .9);\n  --khoi-bong: 0 3px 10px rgba(154, 107, 15, .12);\n}\n.khoi-dau h2 { letter-spacing: .2px; }\n.khoi-dau .dem-khoi { color: #8a5d0b; }\n.khoi-nav a { background: rgba(255, 252, 244, .95); border-color: var(--vien); color: var(--nau); }\n.khoi-nav a:hover { border-color: var(--vang); background: #fff6dc; }\n.khoi-nav b { color: var(--vang-dam); }\n.khoi-trong { background: rgba(255, 252, 244, .9); border-color: #e3c06a; color: var(--phu); }\n";
  if (css) {
    var st = document.createElement("style");
    st.id = "giao-dien";
    st.textContent = css;
    (document.head || document.documentElement).appendChild(st);
  }
})();
/* ===== Trang trí Phật giáo: tượng Phật, tràng hạt, hoa sen, ánh sáng ===== */
(function () {
  /* Tượng Phật ngồi thiền trên toà sen, có hào quang */
  var TUONG = '<svg viewBox="0 0 220 240" role="img" aria-label="Seated Buddha in meditation on a lotus">' +
    '<defs>' +
      '<radialGradient id="hq" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff6cf"/><stop offset=".6" stop-color="#f7dc8c" stop-opacity=".75"/><stop offset="1" stop-color="#f2c65c" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="vangt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f9de8a"/><stop offset="1" stop-color="#c8911f"/></linearGradient>' +
      '<linearGradient id="vangsen" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9a8"/><stop offset="1" stop-color="#d9a73a"/></linearGradient>' +
    '</defs>' +
    '<circle cx="110" cy="96" r="104" fill="url(#hq)"/>' +
    '<circle cx="110" cy="72" r="40" fill="none" stroke="#e7b84a" stroke-width="2.4" opacity=".8"/>' +
    '<circle cx="110" cy="72" r="46" fill="none" stroke="#f2c65c" stroke-width="1" opacity=".6"/>' +
    /* thân */
    '<path d="M36,190 Q110,160 184,190 Q186,204 164,206 H56 Q34,204 36,190 Z" fill="url(#vangt)"/>' +
    '<path d="M72,178 Q66,128 86,110 Q97,103 110,103 Q123,103 134,110 Q154,128 148,178 Z" fill="url(#vangt)"/>' +
    '<path d="M86,111 Q64,124 66,154 Q68,174 92,176 L104,170 Q84,164 82,148 Q82,128 94,116 Z" fill="#dcae44"/>' +
    '<path d="M134,111 Q156,124 154,154 Q152,174 128,176 L116,170 Q136,164 138,148 Q138,128 126,116 Z" fill="#dcae44"/>' +
    '<path d="M88,112 Q110,140 140,170" stroke="#b9861f" stroke-width="1.6" fill="none" opacity=".7"/>' +
    '<path d="M96,108 Q116,136 144,162" stroke="#b9861f" stroke-width="1.2" fill="none" opacity=".5"/>' +
    '<ellipse cx="110" cy="172" rx="22" ry="7.5" fill="#f3cf72" stroke="#b9861f" stroke-width="1"/>' +
    '<path d="M60,194 Q110,180 160,194" stroke="#b9861f" stroke-width="1.4" fill="none" opacity=".6"/>' +
    /* đầu */
    '<rect x="102" y="90" width="16" height="16" rx="4" fill="#e9bf5a"/>' +
    '<ellipse cx="89.5" cy="76" rx="4.4" ry="13" fill="#e2b44e"/>' +
    '<ellipse cx="130.5" cy="76" rx="4.4" ry="13" fill="#e2b44e"/>' +
    '<ellipse cx="110" cy="72" rx="19" ry="22" fill="#f5d27a"/>' +
    '<path d="M91,64 Q92,47 110,46 Q128,47 129,64 Q120,57 110,57 Q100,57 91,64 Z" fill="#8a5d0b"/>' +
    '<ellipse cx="110" cy="44" rx="9" ry="7.5" fill="#8a5d0b"/>' +
    '<circle cx="110" cy="36" r="3" fill="#c8911f"/>' +
    '<circle cx="110" cy="64" r="1.4" fill="#b9861f"/>' +
    '<path d="M99,73 Q103,76 107,73 M113,73 Q117,76 121,73" stroke="#7d5410" stroke-width="1.4" fill="none" stroke-linecap="round"/>' +
    '<path d="M106,85 Q110,87.5 114,85" stroke="#9a6b0f" stroke-width="1.3" fill="none" stroke-linecap="round"/>' +
    /* toà sen */
    '<g stroke="#b9861f" stroke-width="1">' +
      '<path d="M24,214 Q40,196 62,206 Q48,220 24,214 Z" fill="url(#vangsen)"/>' +
      '<path d="M196,214 Q180,196 158,206 Q172,220 196,214 Z" fill="url(#vangsen)"/>' +
      '<path d="M50,218 Q62,194 88,204 Q76,224 50,218 Z" fill="url(#vangsen)"/>' +
      '<path d="M170,218 Q158,194 132,204 Q144,224 170,218 Z" fill="url(#vangsen)"/>' +
      '<path d="M84,222 Q96,196 110,198 Q124,196 136,222 Q110,230 84,222 Z" fill="url(#vangsen)"/>' +
    '</g>' +
    '<path d="M30,222 Q110,240 190,222" stroke="#c8911f" stroke-width="2" fill="none"/>' +
    '</svg>';

  /* Hoa sen */
  function hoaSen(nhan) {
    return '<svg viewBox="0 0 120 100" role="img" aria-label="' + nhan + '">' +
      '<g stroke="#c77b8f" stroke-width=".8">' +
      '<path d="M60,82 Q20,80 8,56 Q34,52 60,82 Z" fill="#f6c6d2"/>' +
      '<path d="M60,82 Q100,80 112,56 Q86,52 60,82 Z" fill="#f6c6d2"/>' +
      '<path d="M60,82 Q26,66 28,30 Q52,44 60,82 Z" fill="#f3b3c4"/>' +
      '<path d="M60,82 Q94,66 92,30 Q68,44 60,82 Z" fill="#f3b3c4"/>' +
      '<path d="M60,82 Q42,50 60,12 Q78,50 60,82 Z" fill="#fbdbe3"/>' +
      '</g>' +
      '<path d="M48,64 Q60,58 72,64" stroke="#f2c65c" stroke-width="3" stroke-linecap="round" fill="none"/>' +
      '<path d="M22,88 Q60,96 98,88 Q60,104 22,88 Z" fill="#7fae6a"/>' +
      '</svg>';
  }

  /* Đèn hoa sen */
  var DEN_SEN = '<svg viewBox="0 0 120 150" role="img" aria-label="Lotus lamp">' +
    '<radialGradient id="lua" cx="50%" cy="60%" r="50%"><stop offset="0" stop-color="#fff6cf"/><stop offset="1" stop-color="#f2c65c" stop-opacity="0"/></radialGradient>' +
    '<circle cx="60" cy="56" r="40" fill="url(#lua)"/>' +
    '<path d="M60,30 Q70,46 60,62 Q50,46 60,30 Z" fill="#f7a830"/><path d="M60,40 Q65,50 60,60 Q55,50 60,40 Z" fill="#fff1b8"/>' +
    '<rect x="57" y="60" width="6" height="10" rx="2" fill="#6b3f12"/>' +
    '<g stroke="#c77b8f" stroke-width=".8">' +
      '<path d="M60,118 Q22,116 12,92 Q36,88 60,118 Z" fill="#f6c6d2"/>' +
      '<path d="M60,118 Q98,116 108,92 Q84,88 60,118 Z" fill="#f6c6d2"/>' +
      '<path d="M60,118 Q30,102 32,72 Q54,84 60,118 Z" fill="#f3b3c4"/>' +
      '<path d="M60,118 Q90,102 88,72 Q66,84 60,118 Z" fill="#f3b3c4"/>' +
      '<path d="M60,118 Q46,92 60,70 Q74,92 60,118 Z" fill="#fbdbe3"/>' +
    '</g>' +
    '<path d="M24,126 Q60,136 96,126 Q60,146 24,126 Z" fill="#7fae6a"/>' +
    '</svg>';

  /* Tràng hạt quanh logo */
  function veTrangHat() {
    var s = '<svg viewBox="0 0 100 120" aria-hidden="true">', i, a, x, y, n = 26;
    s += '<defs><radialGradient id="hat" cx="35%" cy="35%" r="65%"><stop offset="0" stop-color="#e6b672"/><stop offset=".6" stop-color="#a8692c"/><stop offset="1" stop-color="#6b3f12"/></radialGradient>' +
         '<radialGradient id="hatlon" cx="35%" cy="35%" r="65%"><stop offset="0" stop-color="#ffe9a8"/><stop offset=".6" stop-color="#d9a73a"/><stop offset="1" stop-color="#8a5d0b"/></radialGradient></defs>';
    for (i = 0; i < n; i++) {
      a = Math.PI / 2 + (i + 0.5) / n * Math.PI * 2;
      if (Math.abs(Math.cos(a)) < 0.12 && Math.sin(a) > 0) continue; // chừa chỗ hạt chủ ở dưới
      x = 50 + Math.cos(a) * 38; y = 46 + Math.sin(a) * 38;
      s += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="4.6" fill="url(#hat)"/>';
    }
    s += '<circle cx="50" cy="86" r="6.4" fill="url(#hatlon)"/>' +
         '<rect x="47" y="92" width="6" height="6" rx="1.5" fill="#c8911f"/>' +
         '<path d="M44,98 Q50,96 56,98 L58,116 Q50,119 42,116 Z" fill="#9b2c2c"/>' +
         '<path d="M46,100 L45,115 M50,100 V117 M54,100 L55,115" stroke="#c94a4a" stroke-width="1"/>' +
         '<rect x="44" y="97" width="12" height="3" rx="1.5" fill="#d9a73a"/>' +
         '</svg>';
    return s;
  }

  /* Nền: hào quang toả sáng và hoa văn sen mờ */
  function veNen() {
    var s = '<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMin slice" aria-hidden="true">' +
      '<defs><radialGradient id="toa" cx="50%" cy="0%" r="70%"><stop offset="0" stop-color="#fff8e1"/><stop offset="1" stop-color="#fff8e1" stop-opacity="0"/></radialGradient></defs>' +
      '<g fill="#fff3cf" opacity=".45">';
    for (var i = 0; i < 24; i++) {
      var a1 = (i / 24) * Math.PI, a2 = ((i + 0.5) / 24) * Math.PI;
      s += '<path d="M800,-40 L' + (800 + Math.cos(a1) * 1500).toFixed(0) + ',' + (-40 + Math.sin(a1) * 1500).toFixed(0) +
           ' L' + (800 + Math.cos(a2) * 1500).toFixed(0) + ',' + (-40 + Math.sin(a2) * 1500).toFixed(0) + ' Z"/>';
    }
    s += '</g><rect width="1600" height="900" fill="url(#toa)"/>';
    // hoa văn sen mờ hai bên
    function senMo(cx, cy, r) {
      var p = '<g fill="none" stroke="#d9a73a" stroke-width="1.4" opacity=".28">';
      for (var k = 0; k < 8; k++) {
        p += '<path d="M' + cx + ',' + cy + ' Q' + (cx - r * 0.4) + ',' + (cy - r * 0.6) + ' ' + cx + ',' + (cy - r) +
             ' Q' + (cx + r * 0.4) + ',' + (cy - r * 0.6) + ' ' + cx + ',' + cy + ' Z" transform="rotate(' + (k * 45) + ' ' + cx + ' ' + cy + ')"/>';
      }
      return p + '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r * 0.18) + '"/></g>';
    }
    s += senMo(180, 260, 110) + senMo(1420, 260, 110) + senMo(240, 620, 80) + senMo(1360, 620, 80) + '</svg>';
    var d = document.createElement("div");
    d.className = "phat-nen";
    d.innerHTML = s;
    document.body.insertBefore(d, document.body.firstChild);
  }

  function themPhat() {
    veNen();

    // Tràng hạt quanh logo
    var logo = document.querySelector("header.dau .logo");
    if (logo) {
      var vong = document.createElement("div");
      vong.className = "phat-trang-hat";
      logo.parentNode.insertBefore(vong, logo);
      vong.innerHTML = veTrangHat();
      vong.appendChild(logo);
    }

    // Hoa sen bên phải đầu trang
    var dau = document.querySelector("header.dau .khung");
    if (dau) {
      var sen = document.createElement("div");
      sen.className = "phat-sen-dau";
      sen.innerHTML = '<svg viewBox="0 0 240 70" aria-hidden="true">' +
        '<g transform="translate(0,4) scale(.62)">' + hoaSen("").replace(/<svg[^>]*>|<\/svg>/g, "") + '</g>' +
        '<g transform="translate(78,-2) scale(.78)">' + hoaSen("").replace(/<svg[^>]*>|<\/svg>/g, "") + '</g>' +
        '<g transform="translate(166,4) scale(.62)">' + hoaSen("").replace(/<svg[^>]*>|<\/svg>/g, "") + '</g>' +
        '</svg>';
      dau.appendChild(sen);
    }

    // Tượng Phật ở đầu phần nội dung (vị trí cao, trang trọng)
    var thongKe = document.querySelector(".thong-ke");
    if (thongKe) {
      var t = document.createElement("div");
      t.className = "phat-tuong";
      t.innerHTML = '<span class="sen-nho">' + hoaSen("Lotus") + '</span>' +
                    '<span class="tuong">' + TUONG + '</span>' +
                    '<span class="sen-nho">' + hoaSen("Lotus") + '</span>';
      thongKe.parentNode.insertBefore(t, thongKe);
    }

    // Mặt hồ sen dưới chân trang
    var ho = document.createElement("div");
    ho.className = "phat-ho";
    ho.innerHTML = '<svg viewBox="0 0 1440 70" preserveAspectRatio="none" aria-hidden="true">' +
      '<path d="M0,30 C120,18 240,40 360,30 C480,20 600,42 720,32 C840,22 960,42 1080,30 C1200,18 1320,40 1440,28 V70 H0 Z" fill="#e9d7a6" opacity=".9"/>' +
      '<path d="M0,46 C160,36 300,56 480,46 C660,36 780,58 960,48 C1140,38 1280,56 1440,44 V70 H0 Z" fill="#f4e6c0"/>' +
      '<g fill="#7fae6a" opacity=".85"><ellipse cx="140" cy="42" rx="34" ry="8"/><ellipse cx="520" cy="50" rx="28" ry="7"/><ellipse cx="930" cy="44" rx="32" ry="8"/><ellipse cx="1300" cy="48" rx="30" ry="7"/></g>' +
      '</svg>';
    document.body.appendChild(ho);

    // Hoa sen và đèn sen hai bên
    var trai = document.createElement("div");
    trai.className = "phat-ben phat-trai";
    trai.innerHTML = hoaSen("Lotus flower");
    var phai = document.createElement("div");
    phai.className = "phat-ben phat-phai";
    phai.innerHTML = DEN_SEN;
    document.body.appendChild(trai);
    document.body.appendChild(phai);

    var main = document.querySelector("main");
    if (main) {
      var cuoi = document.createElement("div");
      cuoi.className = "phat-cuoi";
      cuoi.innerHTML = hoaSen("Lotus flower") + DEN_SEN;
      main.appendChild(cuoi);
    }

    // Đốm sáng vàng bay lên nhẹ nhàng
    var so = window.innerWidth < 600 ? 14 : 28;
    for (var i = 0; i < so; i++) {
      var b = document.createElement("span");
      b.className = "anh-sang";
      var co = 6 + Math.random() * 10;
      b.style.width = b.style.height = co + "px";
      b.style.left = (Math.random() * 100) + "vw";
      b.style.animationDuration = (14 + Math.random() * 14).toFixed(1) + "s";
      b.style.animationDelay = (-Math.random() * 28).toFixed(1) + "s";
      document.body.appendChild(b);
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", themPhat);
  else themPhat();
})();

/* ===== Tiếng gõ mõ: gõ đều liên tục ở trang chủ cho đến khi bấm vào làm bài ===== */
(function () {
  var KHOA_TAT = "vstep-mo-tat";
  var NHIP = 700;             // khoảng cách giữa 2 tiếng mõ (mili giây)
  function doc(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function ghi(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  var AC = window.AudioContext || window.webkitAudioContext, ctx = null, hen = null, daTuongTac = false;

  // Một tiếng "cốc" của mõ gỗ
  function goMotTieng(c, t, manh) {
    var ra = c.createGain(); ra.gain.value = 0.6; ra.connect(c.destination);
    [[560, 1, 0.22], [1270, 0.35, 0.09], [2150, 0.12, 0.05]].forEach(function (p) {
      var o = c.createOscillator(), g = c.createGain();
      o.type = "sine";
      o.frequency.setValueAtTime(p[0] * 1.04, t);
      o.frequency.exponentialRampToValueAtTime(p[0], t + 0.03);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(p[1] * manh, t + 0.003);
      g.gain.exponentialRampToValueAtTime(0.0001, t + p[2]);
      o.connect(g); g.connect(ra);
      o.start(t); o.stop(t + p[2] + 0.02);
    });
    var n = Math.floor(c.sampleRate * 0.02), buf = c.createBuffer(1, n, c.sampleRate), d = buf.getChannelData(0);
    for (var i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3);
    var src = c.createBufferSource(), bp = c.createBiquadFilter(), gn = c.createGain();
    src.buffer = buf; bp.type = "bandpass"; bp.frequency.value = 1800; bp.Q.value = 2.5;
    gn.gain.value = 0.5 * manh;
    src.connect(bp); bp.connect(gn); gn.connect(ra);
    src.start(t);
  }

  function batGo() {
    if (!AC || hen || doc(KHOA_TAT) === "1" || document.hidden) return;
    try {
      ctx = ctx || new AC();
      var chay = function () {
        if (hen || ctx.state !== "running") return;
        var go = function () { goMotTieng(ctx, ctx.currentTime + 0.02, 0.85 + Math.random() * 0.1); };
        go();
        hen = setInterval(go, NHIP);
      };
      if (ctx.state === "suspended") ctx.resume().then(chay); else chay();
    } catch (e) {}
  }
  function dungGo() { if (hen) { clearInterval(hen); hen = null; } }
  window.vstepDungMo = dungGo;

  // Bắt đầu ở lần chạm/bấm/gõ phím đầu tiên (trình duyệt chặn tự phát âm thanh)
  function choTuongTac() {
    var lan = function (e) {
      var t = e && e.target;
      if (t && t.closest && (t.closest(".nut-mo") || t.closest(".ds-bai a"))) return;
      daTuongTac = true;
      ["pointerdown", "keydown", "touchstart"].forEach(function (ev) { document.removeEventListener(ev, lan, true); });
      batGo();
    };
    ["pointerdown", "keydown", "touchstart"].forEach(function (ev) { document.addEventListener(ev, lan, true); });
  }

  // Bấm vào một bài để làm: dừng tiếng mõ
  document.addEventListener("click", function (e) {
    var t = e.target;
    if (t && t.closest && t.closest(".ds-bai a")) dungGo();
  }, true);

  // Chuyển sang tab khác thì tạm dừng, quay lại thì gõ tiếp
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) dungGo(); else if (daTuongTac) batGo();
  });
  window.addEventListener("pagehide", dungGo);

  // Nút bật/tắt tiếng mõ
  function nutAmThanh() {
    var st = document.createElement("style");
    st.textContent = ".nut-mo{position:fixed;left:16px;bottom:80px;z-index:40;width:44px;height:44px;border-radius:50%;" +
      "border:1px solid #ead39a;background:rgba(255,248,228,.95);box-shadow:0 3px 10px rgba(154,107,15,.25);cursor:pointer;" +
      "display:grid;place-items:center;padding:0}.nut-mo svg{width:28px;height:28px}.nut-mo.tat{opacity:.55}" +
      ".nut-mo.tat::after{content:'';position:absolute;width:30px;height:2.5px;background:#9b2c2c;transform:rotate(-40deg);border-radius:2px}";
    document.head.appendChild(st);
    var b = document.createElement("button");
    b.type = "button"; b.className = "nut-mo";
    var capNhat = function () {
      var tat = doc(KHOA_TAT) === "1";
      b.classList.toggle("tat", tat);
      b.setAttribute("aria-label", tat ? "Turn wooden fish sound on" : "Turn wooden fish sound off");
      b.title = tat ? "Sound off" : "Sound on";
    };
    b.innerHTML = '<svg viewBox="0 0 40 40" aria-hidden="true"><ellipse cx="18" cy="24" rx="14" ry="11" fill="#b5651d"/>' +
      '<path d="M8,24 Q18,30 28,24" stroke="#6b3f12" stroke-width="2" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="13" cy="19" rx="4" ry="2.4" fill="#e09a52" opacity=".7"/>' +
      '<path d="M28,8 L36,16" stroke="#8a5530" stroke-width="2.6" stroke-linecap="round"/><circle cx="27" cy="7" r="3.6" fill="#c8911f"/></svg>';
    b.addEventListener("click", function (e) {
      e.stopPropagation();
      var tat = doc(KHOA_TAT) === "1";
      ghi(KHOA_TAT, tat ? "0" : "1");
      capNhat();
      if (tat) { daTuongTac = true; batGo(); } else dungGo();
    });
    capNhat();
    document.body.appendChild(b);
  }

  function batDau() { nutAmThanh(); batGo(); choTuongTac(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", batDau);
  else batDau();
})();
