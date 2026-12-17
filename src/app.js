(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var all = function (sel, root) { return [].slice.call((root || document).querySelectorAll(sel)); };
  var norm = function (s) { return (s || "").normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase(); };
  function readJSON(id) { try { return JSON.parse($(id).textContent); } catch (e) { return null; } }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }

  /* theme: system by default, remembered per viewer */
  var tb = $("theme-btn"), root = document.documentElement;
  function isDark() { var t = root.dataset.theme; return t ? t === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches; }
  function label() { if (tb) tb.textContent = isDark() ? "House lights" : "Lights down"; }
  if (tb) { label(); tb.addEventListener("click", function () { var n = isDark() ? "light" : "dark"; root.dataset.theme = n; store("mic-theme", n); label(); }); }

  /* reading progress */
  var pr = $("progress");
  if (pr) window.addEventListener("scroll", function () {
    var h = document.documentElement, max = h.scrollHeight - h.clientHeight;
    pr.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%";
  }, { passive: true });

  /* footnotes: hover or focus shows the source title */
  all("sup.fn a").forEach(function (a) {
    var li = $("src-" + a.dataset.n); if (li) a.title = li.textContent.trim();
  });

  /* chip groups + search filter helper */
  function filter(input, chipsSel, items, attrS, attrK) {
    var q = $(input), k = "", chips = all(chipsSel);
    function go() {
      var t = norm(q ? q.value.trim() : ""), n = 0;
      items.forEach(function (el) {
        var m = (!t || norm(el.dataset[attrS] || el.textContent).indexOf(t) > -1) && (!k || el.dataset[attrK] === k);
        el.classList.toggle("hide", !m); if (m) n++;
      });
      return n;
    }
    chips.forEach(function (b) { b.addEventListener("click", function () { k = b.dataset[attrK]; chips.forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); }); after(go()); }); });
    var cnt = null, after = function (n) { if (cnt) cnt.textContent = n + " of " + items.length; };
    if (q) q.addEventListener("input", function () { after(go()); });
    return function (c) { cnt = c; after(go()); };
  }
  [["ty", "#types"], ["mi", "#mics"], ["mo", "#moments"], ["ma", "#makers"]].forEach(function (t) {
    var rows = all("#" + t[0] + "-list tr");
    if (rows.length) filter(t[0] + "-q", t[1] + " .chips button", rows, "s", "k")($(t[0] + "-cnt"));
  });
  var gl = all("#gl-list li");
  if (gl.length) filter("gl-q", "#glossary .chips button", gl, "s", "x")(null);
  var tl = all("#tl-list li");
  if (tl.length) filter(null, "#timeline .chips button", tl, "s", "era")(null);

  /* the pickup pattern: a mic seen from above, a singer you can drag, and the level the mic hears */
  var pc = $("ppc");
  if (pc) {
    var g = pc.getContext("2d"), W = pc.width, C = W / 2, R = W * .4, pat = "card", sx = C, sy = C - R * .55, drag = false;
    var dbo = $("pp-db"), bar = $("pp-bar");
    var P = { card: function (t) { return .5 + .5 * Math.cos(t); }, super: function (t) { return .37 + .63 * Math.cos(t); }, fig8: function (t) { return Math.cos(t); }, omni: function () { return 1; } };
    function css(n) { return getComputedStyle(document.documentElement).getPropertyValue(n).trim() || "#ff4a3f"; }
    function level() {
      var dx = sx - C, dy = sy - C, d = Math.max(18, Math.hypot(dx, dy)), th = Math.atan2(dx, -dy);
      var gain = Math.abs(P[pat](th));
      var db = 20 * Math.log10(Math.max(1e-4, gain)) + 20 * Math.log10((R * .55) / d) - 6;
      return Math.max(-60, Math.min(6, db));
    }
    function draw() {
      g.clearRect(0, 0, W, W);
      var red = css("--beam");
      /* range rings */
      g.strokeStyle = "rgba(201,204,209,.16)"; g.lineWidth = 1;
      for (var k = 1; k <= 4; k++) { g.beginPath(); g.arc(C, C, R * k / 4, 0, Math.PI * 2); g.stroke(); }
      g.beginPath(); g.moveTo(C, C - R); g.lineTo(C, C + R); g.moveTo(C - R, C); g.lineTo(C + R, C); g.stroke();
      /* pattern */
      g.beginPath();
      for (var a = 0; a <= 360; a += 2) {
        var t = a * Math.PI / 180, r = Math.abs(P[pat](t)) * R, x = C + Math.sin(t) * r, y = C - Math.cos(t) * r;
        a ? g.lineTo(x, y) : g.moveTo(x, y);
      }
      g.closePath(); g.fillStyle = "rgba(255,74,63,.16)"; g.fill(); g.strokeStyle = red; g.lineWidth = 2.5; g.stroke();
      if (pat === "fig8" || pat === "super") {
        g.font = "600 13px 'IBM Plex Mono',monospace"; g.fillStyle = "rgba(201,204,209,.55)"; g.textAlign = "center";
        g.fillText(pat === "fig8" ? "out of phase" : "rear lobe", C, C + R * (pat === "fig8" ? .62 : .42));
      }
      /* mic from above */
      g.fillStyle = "#c9ccd1"; g.beginPath(); g.arc(C, C, 15, 0, Math.PI * 2); g.fill();
      g.fillStyle = "#2a2d33"; g.fillRect(C - 6, C + 10, 12, 34);
      g.strokeStyle = "#6b7079"; g.lineWidth = 1;
      for (var q = -9; q <= 9; q += 4.5) { g.beginPath(); g.moveTo(C - 13, C + q); g.lineTo(C + 13, C + q); g.stroke(); }
      /* singer */
      g.fillStyle = "#f4f0ea"; g.beginPath(); g.arc(sx, sy, 13, 0, Math.PI * 2); g.fill();
      g.strokeStyle = red; g.lineWidth = 2; g.beginPath(); g.arc(sx, sy, 20, 0, Math.PI * 2); g.stroke();
      var db = level(), pct = Math.max(0, Math.min(100, (db + 60) / 66 * 100));
      bar.style.width = pct.toFixed(1) + "%"; bar.parentNode.style.setProperty("--mw", bar.parentNode.clientWidth + "px");
      dbo.textContent = (db <= -59.5 ? "-60" : (db > 0 ? "+" : "") + db.toFixed(0)) + " dB";
    }
    function at(e) { var b = pc.getBoundingClientRect(), x = (e.clientX - b.left) / b.width * W, y = (e.clientY - b.top) / b.height * W, dx = x - C, dy = y - C, d = Math.hypot(dx, dy), m = R * 1.05; if (d > m) { x = C + dx / d * m; y = C + dy / d * m; } sx = x; sy = y; draw(); }
    pc.addEventListener("pointerdown", function (e) { drag = true; pc.setPointerCapture(e.pointerId); at(e); });
    pc.addEventListener("pointermove", function (e) { if (drag) at(e); });
    pc.addEventListener("pointerup", function () { drag = false; });
    pc.addEventListener("keydown", function (e) { var st = 12; if (e.key === "ArrowLeft") sx -= st; else if (e.key === "ArrowRight") sx += st; else if (e.key === "ArrowUp") sy -= st; else if (e.key === "ArrowDown") sy += st; else return; e.preventDefault(); draw(); });
    pc.tabIndex = 0;
    document.querySelectorAll(".pp-pat button").forEach(function (b) {
      b.addEventListener("click", function () {
        pat = b.getAttribute("data-p");
        document.querySelectorAll(".pp-pat button").forEach(function (o) { o.setAttribute("aria-checked", o === b ? "true" : "false"); });
        draw();
      });
    });
    window.addEventListener("resize", draw);
    draw();
  }
  /* quiz */
  var qd = readJSON("quiz-data"), qz = $("quiz");
  if (qd && qz) {
    var score = 0, done = 0;
    qd.forEach(function (q, i) {
      var d = document.createElement("div"); d.className = "q";
      d.innerHTML = "<p><b>" + (i + 1) + ".</b> " + q.q.replace(/</g, "&lt;") + "</p>";
      q.options.forEach(function (o, j) {
        var b = document.createElement("button"); b.type = "button"; b.textContent = o;
        b.addEventListener("click", function () {
          if (d.dataset.done) return; d.dataset.done = 1; done++;
          if (j === q.answer) { score++; b.classList.add("right"); } else { b.classList.add("wrong"); d.querySelectorAll("button")[q.answer].classList.add("right"); }
          var w = document.createElement("p"); w.className = "why";
          w.innerHTML = q.why.replace(/</g, "&lt;") + (q.section ? ' <a href="/' + q.section + '/">Read more</a>' : "") + (done === qd.length ? " <b>Score: " + score + " of " + qd.length + ".</b>" : "");
          d.appendChild(w);
        });
        d.appendChild(b);
      });
      qz.appendChild(d);
    });
  }
})();
