/* ===== Trang trí Noel: ông già Noel, cây thông, người tuyết, tuyết rơi ===== */
(function () {
  var XE = '<svg viewBox="0 0 470 82" role="img" aria-label="Santa in a sleigh pulled by reindeer">' +
    '<defs><g id="tlo">' +
      '<path d="M10,6 l7,8 M5,7 l5,9 M-10,6 l-9,6 M-14,4 l-9,4" stroke="#8a5530" stroke-width="3" stroke-linecap="round"/>' +
      '<circle cx="-18" cy="-3" r="3.2" fill="#f3e6d6"/>' +
      '<ellipse cx="0" cy="0" rx="18" ry="9.5" fill="#a86b3c"/>' +
      '<ellipse cx="2" cy="3.5" rx="10" ry="4" fill="#c58a5a"/>' +
      '<path d="M4,-9 L6,9" stroke="#c93b3b" stroke-width="3"/>' +
      '<path d="M12,-5 Q17,-12 21,-15" stroke="#a86b3c" stroke-width="7" stroke-linecap="round" fill="none"/>' +
      '<path d="M22,-23 l-2,-8 M21,-27 l-4,-3 M26,-23 l2,-8 M27,-27 l4,-3" stroke="#7a4a26" stroke-width="2" stroke-linecap="round"/>' +
      '<ellipse cx="18.5" cy="-22" rx="3.4" ry="1.7" fill="#a86b3c" transform="rotate(-25 18.5 -22)"/>' +
      '<ellipse cx="24" cy="-18" rx="7" ry="6" fill="#a86b3c"/>' +
      '<ellipse cx="30" cy="-16" rx="4.2" ry="3.6" fill="#c58a5a"/>' +
      '<circle cx="23.5" cy="-20" r="1.3" fill="#2a1a10"/>' +
    '</g></defs>' +
    '<g fill="#fff" opacity=".8"><circle cx="150" cy="12" r="1.4"/><circle cx="250" cy="72" r="1.2"/><circle cx="128" cy="68" r="1"/><circle cx="350" cy="70" r="1.3"/><circle cx="455" cy="66" r="1.3"/></g>' +
    '<path d="M98,38 L165,40 L219,34 L273,40 L327,34 L381,40 L435,32" stroke="#f2c65c" stroke-width="1.4" fill="none" stroke-linejoin="round"/>' +
    '<use href="#tlo" transform="translate(160,44)"/>' +
    '<use href="#tlo" transform="translate(214,38)"/>' +
    '<use href="#tlo" transform="translate(268,44)"/>' +
    '<use href="#tlo" transform="translate(322,38)"/>' +
    '<use href="#tlo" transform="translate(376,44)"/>' +
    '<use href="#tlo" transform="translate(430,36)"/>' +
    '<circle cx="193.8" cy="27.5" r="2.4" fill="#4a2c18"/>' +
    '<circle cx="247.8" cy="21.5" r="2.4" fill="#4a2c18"/>' +
    '<circle cx="301.8" cy="27.5" r="2.4" fill="#4a2c18"/>' +
    '<circle cx="355.8" cy="21.5" r="2.4" fill="#4a2c18"/>' +
    '<circle cx="409.8" cy="27.5" r="2.4" fill="#4a2c18"/>' +
    '<circle cx="463.8" cy="19.5" r="6" fill="#ff5a5a" opacity=".25"/><circle cx="463.8" cy="19.5" r="3" fill="#ff5a5a"/>' +
    '<rect x="18" y="22" width="18" height="18" rx="2" fill="#2f8f5b"/><rect x="25" y="22" width="4" height="18" fill="#f2c65c"/><rect x="30" y="16" width="16" height="24" rx="2" fill="#f6f2ea"/><rect x="36" y="16" width="4" height="24" fill="#d7262f"/><path d="M38,16 q-6,-7 -9,-1 q3,3 9,1 q6,-7 9,-1 q-3,3 -9,1" fill="#d7262f"/>' +
    '<circle cx="54" cy="33" r="14" fill="#c63d3d" stroke="#fff" stroke-width="1.6"/>' +
    '<path d="M60,31 Q76,31 94,37" stroke="#c63d3d" stroke-width="6" stroke-linecap="round" fill="none"/>' +
    '<circle cx="95" cy="37.5" r="3.6" fill="#2f8f5b"/>' +
    '<ellipse cx="55" cy="24" rx="9.5" ry="8.5" fill="#fff"/>' +
    '<circle cx="55" cy="15" r="7.5" fill="#f6d2b8"/>' +
    '<circle cx="52.5" cy="14.5" r="1" fill="#3a2a22"/><circle cx="57.5" cy="14.5" r="1" fill="#3a2a22"/>' +
    '<circle cx="55" cy="17.5" r="1.6" fill="#f0a89a"/>' +
    '<path d="M46.5,11 Q52,-4 68,3 L63,10 Z" fill="#c93b3b" stroke="#fff" stroke-width="1.2" stroke-linejoin="round"/>' +
    '<circle cx="68" cy="4" r="3" fill="#fff"/>' +
    '<rect x="46" y="8.5" width="18" height="4.2" rx="2.1" fill="#fff"/>' +
    '<path d="M14,40 H94 Q104,40 108,28 L110,22 H118 L114,36 Q108,60 86,60 H26 Q14,60 14,50 Z" fill="#d7262f"/>' +
    '<path d="M14,42 H96" stroke="#f2c65c" stroke-width="2.6"/><g fill="#ffe28a"><circle cx="24" cy="51" r="1.6"/><circle cx="36" cy="51" r="1.6"/><circle cx="48" cy="51" r="1.6"/><circle cx="60" cy="51" r="1.6"/><circle cx="72" cy="51" r="1.6"/><circle cx="84" cy="51" r="1.6"/></g>' +
    '<path d="M30,60 v9 M80,60 v9" stroke="#f2c65c" stroke-width="2.4" stroke-linecap="round"/>' +
    '<path d="M8,70 H94 Q110,70 114,60" stroke="#f2c65c" stroke-width="3" fill="none" stroke-linecap="round"/>' +
    '</svg>';

  var THONG = '<svg viewBox="0 0 160 225" role="img" aria-label="Christmas tree">' +
    '<ellipse cx="80" cy="210" rx="72" ry="11" fill="#f4f7fb" opacity=".92"/>' +
    '<rect x="70" y="164" width="20" height="24" rx="3" fill="#8a5a32"/>' +
    '<g stroke-linejoin="round" stroke-width="8">' +
      '<path d="M80,96 L138,164 H22 Z" fill="#25734a" stroke="#25734a"/>' +
      '<path d="M80,60 L124,120 H36 Z" fill="#2a8152" stroke="#2a8152"/>' +
      '<path d="M80,30 L110,78 H50 Z" fill="#2f8f5b" stroke="#2f8f5b"/>' +
    '</g>' +
    '<g stroke="#fff" stroke-width="4.5" fill="none" stroke-linecap="round">' +
      '<path d="M48,80 Q56,74 64,80 Q72,74 80,80 Q88,74 96,80 Q104,74 112,80"/>' +
      '<path d="M34,122 Q43,115 52,122 Q61,115 70,122 Q79,115 88,122 Q97,115 106,122 Q115,115 124,122"/>' +
      '<path d="M20,166 Q30,159 40,166 Q50,159 60,166 Q70,159 80,166 Q90,159 100,166 Q110,159 120,166 Q130,159 140,166"/>' +
    '</g>' +
    '<path d="M58,94 Q80,104 106,92 M44,140 Q80,154 118,138" stroke="#f2c65c" stroke-width="2" fill="none" stroke-dasharray="3 4" stroke-linecap="round"/>' +
    '<g><circle cx="70" cy="62" r="4" fill="#e05252"/><circle cx="92" cy="68" r="3.6" fill="#f2c65c"/>' +
    '<circle cx="60" cy="106" r="4.2" fill="#f2c65c"/><circle cx="96" cy="104" r="4.2" fill="#e05252"/><circle cx="80" cy="88" r="3.4" fill="#9fd3ff"/>' +
    '<circle cx="48" cy="150" r="4.5" fill="#e05252"/><circle cx="78" cy="146" r="4" fill="#9fd3ff"/><circle cx="110" cy="152" r="4.5" fill="#f2c65c"/>' +
    '<circle cx="64" cy="132" r="3.4" fill="#9fd3ff"/><circle cx="98" cy="130" r="3.6" fill="#e05252"/></g>' +
    '<path d="M80,6 l4.4,9 9.8,1.4 -7.1,6.9 1.7,9.8 -8.8,-4.6 -8.8,4.6 1.7,-9.8 -7.1,-6.9 9.8,-1.4 z" fill="#f2c65c" stroke="#f2c65c" stroke-width="2" stroke-linejoin="round"/>' +
    '<rect x="26" y="180" width="32" height="26" rx="3" fill="#d94848"/><rect x="39" y="180" width="6" height="26" fill="#f2c65c"/><rect x="26" y="190" width="32" height="6" fill="#f2c65c"/>' +
    '<path d="M42,180 q-8,-9 -12,-2 q4,4 12,2 q8,-9 12,-2 q-4,4 -12,2" fill="#f2c65c"/>' +
    '<rect x="100" y="186" width="30" height="20" rx="3" fill="#f2c65c"/><rect x="112" y="186" width="6" height="20" fill="#2f8f5b"/>' +
    '</svg>';

  var NGUOI_TUYET = '<svg viewBox="0 0 150 225" role="img" aria-label="Snowman">' +
    '<ellipse cx="75" cy="211" rx="64" ry="10" fill="#f4f7fb" opacity=".92"/>' +
    '<path d="M46,102 L14,84 M24,90 l-6,-12 M104,102 L136,80 M126,86 l8,-10" stroke="#7a4a26" stroke-width="3" stroke-linecap="round"/>' +
    '<circle cx="75" cy="166" r="42" fill="#f7f9fc"/>' +
    '<ellipse cx="86" cy="178" rx="24" ry="20" fill="#e4ebf3" opacity=".7"/>' +
    '<circle cx="75" cy="105" r="31" fill="#f7f9fc"/>' +
    '<circle cx="75" cy="56" r="24" fill="#f7f9fc"/>' +
    '<rect x="56" y="14" width="38" height="22" rx="3" fill="#2b2f3a"/>' +
    '<rect x="56" y="27" width="38" height="5" fill="#c93b3b"/>' +
    '<rect x="47" y="33" width="56" height="6" rx="3" fill="#2b2f3a"/>' +
    '<circle cx="88" cy="25" r="2.6" fill="#e05252"/><path d="M84,24 q-5,-4 -8,1 M92,24 q5,-4 8,1" stroke="#2f8f5b" stroke-width="2.4" stroke-linecap="round" fill="none"/>' +
    '<circle cx="67" cy="52" r="2.8" fill="#2b2f3a"/><circle cx="83" cy="52" r="2.8" fill="#2b2f3a"/>' +
    '<circle cx="61" cy="62" r="4" fill="#f4a3a3" opacity=".55"/><circle cx="89" cy="62" r="4" fill="#f4a3a3" opacity=".55"/>' +
    '<path d="M75,57 L90,61 L75,64 Z" fill="#f08a3c"/>' +
    '<path d="M67,67 Q75,73 83,67" stroke="#2b2f3a" stroke-width="2" fill="none" stroke-linecap="round"/>' +
    '<rect x="51" y="75" width="48" height="11" rx="5.5" fill="#c93b3b"/>' +
    '<rect x="80" y="80" width="11" height="28" rx="4" fill="#b83434" transform="rotate(-8 85 94)"/>' +
    '<path d="M60,76 v10 M70,76 v10 M81,96 h10" stroke="#fff" stroke-width="2" opacity=".8"/>' +
    '<circle cx="75" cy="100" r="3.6" fill="#2b2f3a"/><circle cx="75" cy="114" r="3.6" fill="#2b2f3a"/><circle cx="75" cy="150" r="3.8" fill="#2b2f3a"/>' +
    '</svg>';


  /* Phong cảnh: trời xanh băng, núi mờ, rừng thông, tuyết, tuần lộc */
  function cayThong(x, day, cao, mau) {
    var r = cao * 0.36, s = "";
    for (var k = 0; k < 4; k++) {
      var top = day - cao + k * cao * 0.2, bot = top + cao * 0.42, w = r * (0.45 + k * 0.22);
      s += "M" + x + "," + top + " L" + (x + w) + "," + bot + " L" + (x - w) + "," + bot + " Z ";
    }
    s += "M" + (x - cao * 0.03) + "," + (day - cao * 0.12) + " h" + (cao * 0.06) + " V" + day + " h" + (-cao * 0.06) + " Z ";
    return '<path d="' + s + '" fill="' + mau + '"/>';
  }
  function rung(tu, den, buoc, day, caoMin, caoMax, mau, hatGiong) {
    var s = "", seed = hatGiong;
    function rnd() { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }
    for (var x = tu; x < den; x += buoc * (0.6 + rnd() * 0.8)) {
      s += cayThong(x, day + rnd() * 10, caoMin + rnd() * (caoMax - caoMin), mau);
    }
    return s;
  }
  function veCanh() {
    var s = '<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true">' +
      '<defs><linearGradient id="suong" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".75"/></linearGradient>' +
      '<filter id="mo"><feGaussianBlur stdDeviation="14"/></filter></defs>' +
      '<path d="M0,520 L120,430 L210,470 L330,330 L430,420 L520,380 L640,470 L760,400 L880,470 L1000,360 L1110,300 L1220,410 L1330,350 L1450,440 L1600,380 V900 H0 Z" fill="#bcd2e2"/>' +
      '<path d="M330,330 L374,370 L356,364 L342,376 L326,362 L310,372 L296,370 Z M1110,300 L1146,336 L1130,331 L1116,342 L1100,330 L1080,337 L1044,336 Z" fill="#eef4f8"/>' +
      '<path d="M0,600 L150,500 L260,560 L400,470 L540,560 L700,520 L860,590 L980,520 L1120,580 L1260,480 L1400,560 L1600,500 V900 H0 Z" fill="#a9c3d6"/>' +
      '<rect x="0" y="470" width="1600" height="220" fill="url(#suong)"/>' +
      rung(0, 1600, 34, 680, 50, 90, "#9db9cd", 7) +
      '<rect x="0" y="600" width="1600" height="120" fill="url(#suong)" opacity=".8"/>' +
      rung(-20, 420, 46, 760, 120, 230, "#7f9fb8", 3) +
      rung(1180, 1640, 46, 760, 120, 230, "#7f9fb8", 11) +
      rung(-40, 300, 70, 820, 200, 330, "#6d8fa9", 5) +
      rung(1320, 1660, 70, 820, 200, 330, "#6d8fa9", 13) +
      '<path d="M0,760 C200,720 380,740 560,770 C760,800 900,740 1100,750 C1300,760 1450,730 1600,745 V900 H0 Z" fill="#f4f8fb"/>' +
      '<path d="M0,820 C260,790 460,830 720,815 C980,800 1180,840 1600,805 V900 H0 Z" fill="#ffffff"/>' +
      /* tuần lộc đứng (bóng) */
      '<g fill="#8eacc2" transform="translate(1490,748)">' +
        '<ellipse cx="0" cy="0" rx="34" ry="13"/><rect x="-28" y="4" width="5" height="34" rx="2"/><rect x="-18" y="6" width="5" height="32" rx="2"/>' +
        '<rect x="18" y="4" width="5" height="34" rx="2"/><rect x="27" y="2" width="5" height="34" rx="2"/>' +
        '<path d="M24,-6 L40,-36 L50,-34 L36,-2 Z"/><ellipse cx="50" cy="-38" rx="11" ry="7" transform="rotate(20 50 -38)"/>' +
        '<path d="M44,-44 l-8,-24 M40,-58 l-10,-6 M38,-64 l4,-10 M50,-45 l6,-24 M54,-60 l9,-6 M55,-66 l-4,-9" stroke="#8eacc2" stroke-width="3.2" stroke-linecap="round"/>' +
        '<path d="M-34,-4 l-7,-6 l3,8 z"/></g>' +
      /* đốm sáng bokeh */
      '<g fill="#fff" filter="url(#mo)" opacity=".55"><circle cx="160" cy="180" r="48"/><circle cx="1450" cy="160" r="40"/><circle cx="300" cy="640" r="36"/><circle cx="1290" cy="620" r="44"/><circle cx="800" cy="120" r="30"/></g>' +
      '</svg>';
    var d = document.createElement("div");
    d.className = "noel-canh";
    d.innerHTML = s;
    document.body.insertBefore(d, document.body.firstChild);
  }


  /* Vòng hoa Noel có chuông quanh logo */
  function veVongHoa() {
    var s = '<svg viewBox="0 0 100 112" aria-hidden="true">', i, a, x, y;
    for (i = 0; i < 22; i++) {
      a = i / 22 * Math.PI * 2;
      x = 50 + Math.cos(a) * 37; y = 46 + Math.sin(a) * 37;
      s += '<ellipse cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" rx="10" ry="5.2" fill="' + (i % 2 ? "#2a7f51" : "#3a9a63") +
           '" transform="rotate(' + (a * 180 / Math.PI + 60).toFixed(0) + ' ' + x.toFixed(1) + ' ' + y.toFixed(1) + ')"/>';
    }
    for (i = 0; i < 22; i++) {
      a = (i + 0.5) / 22 * Math.PI * 2;
      x = 50 + Math.cos(a) * 33; y = 46 + Math.sin(a) * 33;
      s += '<ellipse cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" rx="7" ry="3.6" fill="#256f47" transform="rotate(' + (a * 180 / Math.PI - 50).toFixed(0) + ' ' + x.toFixed(1) + ' ' + y.toFixed(1) + ')"/>';
    }
    [20, 75, 130, 200, 250, 320].forEach(function (d) {
      var r = d * Math.PI / 180, cx = 50 + Math.cos(r) * 38, cy = 46 + Math.sin(r) * 38;
      s += '<circle cx="' + (cx - 2.5).toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="2.6" fill="#e0262f"/><circle cx="' + (cx + 2.2).toFixed(1) + '" cy="' + (cy + 1.6).toFixed(1) + '" r="2.4" fill="#c81f28"/>';
    });
    s += '<g class="noel-chuong">' +
      '<path d="M44,88 L40,100 M56,88 L60,100" stroke="#c81f28" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M33,98 Q33,88 40,87 Q47,88 47,98 L49,102 H31 Z" fill="#f2c65c" stroke="#d9a73a" stroke-width="1"/><circle cx="40" cy="103.5" r="2.4" fill="#d9a73a"/>' +
      '<path d="M53,98 Q53,88 60,87 Q67,88 67,98 L69,102 H51 Z" fill="#f2c65c" stroke="#d9a73a" stroke-width="1"/><circle cx="60" cy="103.5" r="2.4" fill="#d9a73a"/>' +
      '</g>' +
      '<path d="M50,84 Q36,74 34,84 Q36,92 50,86 Q64,92 66,84 Q64,74 50,84 Z" fill="#e0262f"/>' +
      '<circle cx="50" cy="85" r="3.6" fill="#b51c24"/>' +
      '</svg>';
    return s;
  }


  /* Đồ trang trí quanh chữ Merry Christmas */
  var TAT = '<svg viewBox="0 0 60 84" aria-hidden="true">' +
    '<path d="M29,0 V8" stroke="#f2c65c" stroke-width="2"/>' +
    '<path d="M16,20 H44 V52 Q44,60 37,64 L23,73 Q10,80 5,69 Q2,60 12,55 L16,52 Z" fill="#d7262f"/>' +
    '<path d="M5,69 Q2,60 12,55 L16,57 Q8,62 11,70 Z" fill="#a91b23"/>' +
    '<path d="M44,52 Q44,60 37,64 L33,59 Q38,55 38,50 Z" fill="#a91b23"/>' +
    '<path d="M30,30 l2.4,5 5.4,.8 -3.9,3.8 .9,5.4 -4.8,-2.5 -4.8,2.5 .9,-5.4 -3.9,-3.8 5.4,-.8z" fill="#f2c65c"/>' +
    '<rect x="12" y="7" width="36" height="15" rx="6" fill="#fff"/>' +
    '<g fill="#e6edf4"><circle cx="20" cy="14" r="2"/><circle cx="30" cy="12" r="2"/><circle cx="40" cy="15" r="2"/></g>' +
    '</svg>';

  var CHUONG = '<svg viewBox="0 0 72 76" aria-hidden="true">' +
    '<path d="M36,0 V10" stroke="#d7262f" stroke-width="2"/>' +
    '<g transform="rotate(-14 26 40)"><path d="M12,58 Q12,30 26,28 Q40,30 40,58 L44,64 H8 Z" fill="#f2c65c" stroke="#d9a73a" stroke-width="1.2"/>' +
    '<path d="M16,56 Q17,36 24,33" stroke="#fff3c4" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".8"/><circle cx="26" cy="67" r="4" fill="#d9a73a"/></g>' +
    '<g transform="rotate(14 46 40)"><path d="M32,58 Q32,30 46,28 Q60,30 60,58 L64,64 H28 Z" fill="#f6d474" stroke="#d9a73a" stroke-width="1.2"/>' +
    '<path d="M36,56 Q37,36 44,33" stroke="#fff3c4" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".8"/><circle cx="46" cy="67" r="4" fill="#d9a73a"/></g>' +
    '<path d="M36,18 Q22,6 20,16 Q22,24 36,20 Q50,24 52,16 Q50,6 36,18 Z" fill="#d7262f"/>' +
    '<path d="M34,20 L28,32 M38,20 L44,32" stroke="#d7262f" stroke-width="3.4" stroke-linecap="round"/>' +
    '<circle cx="36" cy="19" r="3.6" fill="#a91b23"/>' +
    '<ellipse cx="26" cy="12" rx="6" ry="3" fill="#2f8f5b" transform="rotate(-25 26 12)"/><ellipse cx="46" cy="12" rx="6" ry="3" fill="#2f8f5b" transform="rotate(25 46 12)"/>' +
    '</svg>';

  var CAU_TUYET = '<svg viewBox="0 0 66 80" aria-hidden="true">' +
    '<circle cx="33" cy="32" r="27" fill="#e8f3fb" stroke="#ffffff" stroke-width="2.4"/>' +
    '<path d="M8,44 Q33,34 58,44 A27,27 0 0 1 8,44 Z" fill="#ffffff"/>' +
    '<path d="M33,14 L42,30 H24 Z M33,22 L45,40 H21 Z" fill="#2f8f5b"/><rect x="31" y="40" width="4" height="5" fill="#8a5a32"/>' +
    '<path d="M33,10 l1.6,3.2 3.5,.5 -2.5,2.4 .6,3.5 -3.2,-1.7 -3.2,1.7 .6,-3.5 -2.5,-2.4 3.5,-.5z" fill="#f2c65c"/>' +
    '<g fill="#fff"><circle cx="18" cy="22" r="1.6"/><circle cx="48" cy="18" r="1.4"/><circle cx="46" cy="32" r="1.6"/><circle cx="16" cy="36" r="1.3"/><circle cx="25" cy="12" r="1.2"/></g>' +
    '<path d="M16,18 Q22,9 31,7" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".9"/>' +
    '<path d="M11,58 H55 L60,74 H6 Z" fill="#a91b23"/><rect x="6" y="70" width="54" height="7" rx="2" fill="#7d1219"/>' +
    '<path d="M11,63 H55" stroke="#f2c65c" stroke-width="2.4"/>' +
    '</svg>';

  var RUY_BANG = '<svg viewBox="0 0 440 80" preserveAspectRatio="none" aria-hidden="true">' +
    '<path d="M2,26 H54 V70 H2 L18,48 Z" fill="#a91b23"/>' +
    '<path d="M438,26 H386 V70 H438 L422,48 Z" fill="#a91b23"/>' +
    '<path d="M38,62 L54,70 V58 Z M402,62 L386,70 V58 Z" fill="#7d1219"/>' +
    '<path d="M38,10 Q220,0 402,10 V62 Q220,52 38,62 Z" fill="#d7262f"/>' +
    '<path d="M44,16 Q220,6 396,16" stroke="#f2c65c" stroke-width="2" fill="none" stroke-dasharray="1 6" stroke-linecap="round"/>' +
    '<path d="M44,56 Q220,46 396,56" stroke="#f2c65c" stroke-width="2" fill="none" stroke-dasharray="1 6" stroke-linecap="round"/>' +
    '</svg>';

  function themNoel() {
    veCanh();

    // Dòng chữ Merry Christmas
    var thongKe = document.querySelector('.thong-ke');
    if (thongKe) {
      var cm = document.createElement('div');
      cm.className = 'chuc-mung-khung';
      cm.innerHTML =
        '<span class="trang-tri lac tat">' + TAT + '</span>' +
        '<span class="trang-tri lac chuong-doi">' + CHUONG + '</span>' +
        '<span class="chuc-mung-bang">' + RUY_BANG + '<span class="chuc-mung">Merry Christmas</span></span>' +
        '<span class="trang-tri lac chuong-doi lat">' + CHUONG + '</span>' +
        '<span class="trang-tri cau-tuyet">' + CAU_TUYET + '</span>';
      thongKe.parentNode.insertBefore(cm, thongKe);
    }

    // Vòng hoa có chuông quanh logo
    var logo = document.querySelector("header.dau .logo");
    if (logo) {
      var vong = document.createElement("div");
      vong.className = "noel-vong";
      logo.parentNode.insertBefore(vong, logo);
      vong.innerHTML = veVongHoa();
      vong.appendChild(logo);
    }

    // Ông già Noel bên phải logo
    var dau = document.querySelector("header.dau .khung");
    if (dau) {
      var xe = document.createElement("div");
      xe.className = "noel-xe";
      xe.innerHTML = XE;
      dau.appendChild(xe);
    }


    // Đống tuyết dưới chân trang
    var day = document.createElement("div");
    day.className = "noel-tuyet-day";
    day.innerHTML = '<svg viewBox="0 0 1440 96" preserveAspectRatio="none" aria-hidden="true">' +
      '<path d="M0,46 C90,20 170,22 250,44 C330,66 400,24 500,30 C600,36 640,62 740,52 C840,42 880,14 990,22 C1100,30 1140,58 1240,50 C1330,43 1380,24 1440,30 V96 H0 Z" fill="#e9eef6"/>' +
      '<path d="M0,64 C110,40 190,48 300,62 C410,76 470,44 580,48 C690,52 730,78 850,70 C970,62 1010,40 1120,46 C1230,52 1300,74 1440,58 V96 H0 Z" fill="#ffffff"/>' +
      '<g fill="#fff"><ellipse cx="180" cy="40" rx="46" ry="16"/><ellipse cx="620" cy="44" rx="58" ry="18"/><ellipse cx="1050" cy="30" rx="50" ry="16"/><ellipse cx="1330" cy="40" rx="40" ry="14"/></g>' +
      '</svg>';
    document.body.appendChild(day);

    // Cây thông bên trái, người tuyết bên phải danh sách bài
    var trai = document.createElement("div");
    trai.className = "noel-ben noel-trai";
    trai.innerHTML = THONG;
    var phai = document.createElement("div");
    phai.className = "noel-ben noel-phai";
    phai.innerHTML = NGUOI_TUYET;
    document.body.appendChild(trai);
    document.body.appendChild(phai);

    // Màn hình nhỏ: đặt ở cuối trang
    var main = document.querySelector("main");
    if (main) {
      var cuoi = document.createElement("div");
      cuoi.className = "noel-cuoi";
      cuoi.innerHTML = THONG + NGUOI_TUYET;
      main.appendChild(cuoi);
    }

    // Tuyết rơi
    var soBong = window.innerWidth < 600 ? 34 : 75;
    for (var i = 0; i < soBong; i++) {
      var b = document.createElement("span");
      var mo = Math.random() < 0.18;
      b.className = mo ? "tuyet mo" : "tuyet";
      var co = mo ? 8 + Math.random() * 8 : 2.5 + Math.random() * 5;
      b.style.width = b.style.height = co + "px";
      b.style.left = (Math.random() * 100) + "vw";
      b.style.opacity = (0.35 + Math.random() * 0.55).toFixed(2);
      b.style.animationDuration = (9 + Math.random() * 12).toFixed(1) + "s";
      b.style.animationDelay = (-Math.random() * 20).toFixed(1) + "s";
      document.body.appendChild(b);
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", themNoel);
  else themNoel();
})();
