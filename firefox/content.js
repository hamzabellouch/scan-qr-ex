(() => {
  if (window.__qrPickerActive) return;
  window.__qrPickerActive = true;

  const Z = 2147483647;

  // ---------- Selection layer ----------
  const overlay = document.createElement("div");
  overlay.style.cssText = `position:fixed;inset:0;z-index:${Z};cursor:crosshair;
    background:rgba(0,0,0,.35);user-select:none;-webkit-user-select:none;`;
  const box = document.createElement("div");
  box.style.cssText = `position:fixed;border:2px solid #3b82f6;background:rgba(59,130,246,.15);
    display:none;pointer-events:none;z-index:${Z};`;
  const hint = document.createElement("div");
  hint.style.cssText = `position:fixed;bottom:16px;left:50%;transform:translateX(-50%);
    display:flex;align-items:center;gap:10px;background:#111;color:#fff;
    font:14px system-ui,sans-serif;padding:8px 10px 8px 14px;
    border-radius:8px;z-index:${Z};pointer-events:none;direction:ltr;white-space:nowrap;`;
  const hintText = document.createElement("span");
  hintText.textContent = "Drag to select the QR code";
  const closeHint = document.createElement("button");
  closeHint.type = "button";
  closeHint.setAttribute("aria-label", "Cancel");
  closeHint.title = "Cancel (Esc)";
  closeHint.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>`;
  closeHint.style.cssText = `all:unset;box-sizing:border-box;pointer-events:auto;cursor:pointer;
    display:flex;align-items:center;justify-content:center;width:22px;height:22px;
    border-radius:50%;color:#e5e7eb;background:rgba(255,255,255,.12);`;
  closeHint.addEventListener("mouseenter", () => { closeHint.style.background = "rgba(255,255,255,.24)"; });
  closeHint.addEventListener("mouseleave", () => { closeHint.style.background = "rgba(255,255,255,.12)"; });
  closeHint.addEventListener("mousedown", (e) => { e.stopPropagation(); });
  closeHint.addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); cleanup(); });
  hint.append(hintText, closeHint);
  document.documentElement.append(overlay, box, hint);

  let start = null;

  function cleanup() {
    overlay.remove(); box.remove(); hint.remove();
    window.removeEventListener("keydown", onKey, true);
    window.removeEventListener("mousemove", onMove, true);
    window.removeEventListener("mouseup", onUp, true);
    window.__qrPickerActive = false;
  }
  function onKey(e) {
    if (e.key === "Escape") { e.preventDefault(); cleanup(); }
  }
  function onMove(e) {
    if (start) updateBox(e.clientX, e.clientY);
  }
  async function onUp(e) {
    if (!start) return;
    const r = rectFrom(start, e.clientX, e.clientY);
    cleanup();
    if (r.w < 10 || r.h < 10) return;
    // Wait a moment so the overlay disappears from the screenshot
    await new Promise((res) => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(res, 60))));
    await scan(r);
  }
  window.addEventListener("keydown", onKey, true);
  window.addEventListener("mousemove", onMove, true);
  window.addEventListener("mouseup", onUp, true);

  overlay.addEventListener("mousedown", (e) => {
    if (e.button !== 0) return;
    e.preventDefault();
    start = { x: e.clientX, y: e.clientY };
    box.style.display = "block";
    updateBox(e.clientX, e.clientY);
  });

  function rectFrom(a, bx, by) {
    return { x: Math.min(a.x, bx), y: Math.min(a.y, by),
             w: Math.abs(bx - a.x), h: Math.abs(by - a.y) };
  }
  function updateBox(x, y) {
    const r = rectFrom(start, x, y);
    Object.assign(box.style, { left: r.x + "px", top: r.y + "px", width: r.w + "px", height: r.h + "px" });
  }

  // ---------- Capture and decode ----------
  async function scan(r) {
    try {
      const resp = await (globalThis.browser ?? globalThis.chrome).runtime.sendMessage({ type: "capture" });
      if (!resp || resp.error) return showResult(null, "Could not capture the page: " + (resp?.error || ""));

      const img = new Image();
      img.src = resp.dataUrl;
      await img.decode();

      // Scale between page coordinates and screenshot pixels (handles devicePixelRatio)
      const sx = img.naturalWidth / window.innerWidth;
      const sy = img.naturalHeight / window.innerHeight;

      // Small padding around the selected area to improve decoding
      const pad = 8;
      const cx = Math.max(0, Math.floor((r.x - pad) * sx));
      const cy = Math.max(0, Math.floor((r.y - pad) * sy));
      const cw = Math.min(img.naturalWidth - cx, Math.ceil((r.w + pad * 2) * sx));
      const ch = Math.min(img.naturalHeight - cy, Math.ceil((r.h + pad * 2) * sy));
      if (cw <= 0 || ch <= 0) return showResult(null, "Selected area is outside the visible page.");

      const canvas = document.createElement("canvas");
      canvas.width = cw; canvas.height = ch;
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      if (!ctx) throw new Error("Canvas 2D context unavailable.");
      ctx.drawImage(img, cx, cy, cw, ch, 0, 0, cw, ch);

      let text = null;

      // 1) Built-in BarcodeDetector if available
      if ("BarcodeDetector" in window) {
        try {
          const det = new BarcodeDetector({ formats: ["qr_code"] });
          const found = await det.detect(canvas);
          if (found.length) text = found[0].rawValue;
        } catch (_) {}
      }
      // 2) jsQR as a fallback
      if (!text) {
        const data = ctx.getImageData(0, 0, cw, ch);
        const code = jsQR(data.data, cw, ch, { inversionAttempts: "attemptBoth" });
        if (code) text = code.data;
      }

      showResult(text, text ? null : "No QR code was found in the selected area. Try a tighter selection.");
    } catch (err) {
      showResult(null, "Could not scan the selected area: " + (err?.message || String(err)));
    }
  }

  // Pure-JS SHA-256 (works on any page, including non-secure http:// pages)
  function sha256Hex(str) {
    const bytes = new TextEncoder().encode(str);
    const K = new Uint32Array([
      0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
      0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
      0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
      0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
      0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
      0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
      0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
      0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2
    ]);
    const H = new Uint32Array([0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19]);
    const len = bytes.length;
    const total = (((len + 9 + 63) >> 6) << 6);
    const buf = new Uint8Array(total);
    buf.set(bytes); buf[len] = 0x80;
    const dv = new DataView(buf.buffer);
    dv.setUint32(total - 8, Math.floor((len * 8) / 4294967296));
    dv.setUint32(total - 4, (len * 8) >>> 0);
    const w = new Uint32Array(64);
    const rotr = (x, n) => (x >>> n) | (x << (32 - n));
    for (let off = 0; off < total; off += 64) {
      for (let i = 0; i < 16; i++) w[i] = dv.getUint32(off + i * 4);
      for (let i = 16; i < 64; i++) {
        const s0 = rotr(w[i-15], 7) ^ rotr(w[i-15], 18) ^ (w[i-15] >>> 3);
        const s1 = rotr(w[i-2], 17) ^ rotr(w[i-2], 19) ^ (w[i-2] >>> 10);
        w[i] = (w[i-16] + s0 + w[i-7] + s1) >>> 0;
      }
      let [a,b,c,d,e,f,g,h] = H;
      for (let i = 0; i < 64; i++) {
        const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
        const ch = (e & f) ^ (~e & g);
        const t1 = (h + S1 + ch + K[i] + w[i]) >>> 0;
        const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
        const maj = (a & b) ^ (a & c) ^ (b & c);
        const t2 = (S0 + maj) >>> 0;
        h = g; g = f; f = e; e = (d + t1) >>> 0;
        d = c; c = b; b = a; a = (t1 + t2) >>> 0;
      }
      H[0]+=a; H[1]+=b; H[2]+=c; H[3]+=d; H[4]+=e; H[5]+=f; H[6]+=g; H[7]+=h;
    }
    return Array.from(H, (x) => x.toString(16).padStart(8, "0")).join("");
  }

  // VirusTotal report link for a URL: /gui/url/<sha256 of URL>/detection?q=<URL>
  function virusTotalLink(raw) {
    let u = raw;
    try { u = new URL(raw).href; } catch (_) {}   // normalize (e.g. add trailing slash)
    return "https://www.virustotal.com/gui/url/" + sha256Hex(u) +
           "/detection?q=" + encodeURIComponent(u);
  }

  // ---------- Show result (Shadow DOM for style isolation) ----------
  const api = globalThis.browser ?? globalThis.chrome;
  async function loadTheme() {
    try { const r = await api.storage.local.get("theme"); return r.theme === "light" ? "light" : "dark"; }
    catch (_) { return "dark"; }
  }
  function saveTheme(t) { try { api.storage.local.set({ theme: t }); } catch (_) {} }

  async function showResult(text, errorMsg) {
    const theme = await loadTheme();
    const host = document.createElement("div");
    host.style.cssText = `all:initial;position:fixed;top:16px;right:16px;z-index:${Z};`;
    const root = host.attachShadow({ mode: "closed" });
    root.innerHTML = `
      <style>
        .card{--bg:#1c1c1e;--fg:#f5f5f5;--out:#2c2c2e;--btn:#3a3a3c;--btnh:#4a4a4d;--btnfg:#fff;
          --err:#fca5a5;--warn:#fcd34d;--track:#48484a;
          font:14px system-ui,sans-serif;background:var(--bg);color:var(--fg);width:340px;
          border-radius:12px;padding:14px;box-shadow:0 8px 30px rgba(0,0,0,.45);direction:ltr}
        .card.light{--bg:#ffffff;--fg:#111111;--out:#f1f1f4;--btn:#e5e7eb;--btnh:#d1d5db;--btnfg:#111111;
          --err:#dc2626;--warn:#b45309;--track:#cbd5e1;box-shadow:0 8px 30px rgba(0,0,0,.25)}
        .head{display:flex;align-items:center;gap:10px;margin-bottom:8px}
        h4{margin:0;font-size:14px}
        .sw{all:unset;box-sizing:border-box;flex:none;margin-left:auto;width:30px;height:30px;
          border-radius:50%;display:flex;align-items:center;justify-content:center;
          cursor:pointer;color:var(--fg)}
        .sw:hover{background:var(--btn)}
        .sw:focus-visible{outline:2px solid #3b82f6;outline-offset:2px}
        .sw svg{width:18px;height:18px;display:block}
        .out{background:var(--out);border-radius:999px;padding:10px;word-break:break-all;
          max-height:140px;overflow:auto;direction:ltr;text-align:left;font-family:ui-monospace,monospace;font-size:13px}
        .err{color:var(--err)}
        .warn{color:var(--warn);font-size:12px;margin-top:8px}
        .row{display:flex;gap:8px;margin-top:10px}
        .row button{flex:1;min-width:0;white-space:nowrap;border:0;border-radius:999px;padding:8px 4px;font:inherit;cursor:pointer;
          background:var(--btn);color:var(--btnfg)}
        .row button:hover{background:var(--btnh)}
        .row button.primary{background:#2563eb;color:#fff}
        .row button.primary:hover{background:#1d4ed8}
      </style>
      <div class="card">
        <div class="head"><h4></h4><button class="sw" title="Light mode" aria-label="Light mode"></button></div>
        <div class="out"></div><div class="warn" hidden></div>
        <div class="row"></div>
      </div>`;
    const $ = (s) => root.querySelector(s);
    const out = $(".out"), row = $(".row"), warn = $(".warn");
    const card = $(".card"), sw = $(".sw");
    const SVG = (inner) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
    const SUN = SVG('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>');
    const MOON = SVG('<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>');

    const applyTheme = (t) => {
      card.classList.toggle("light", t === "light");
      // Sun while in dark mode (click for light), crescent moon while in light mode (click for dark)
      sw.innerHTML = t === "light" ? MOON : SUN;
      const label = t === "light" ? "Switch to dark mode" : "Switch to light mode";
      sw.title = label; sw.setAttribute("aria-label", label);
    };
    let current = theme;
    applyTheme(current);
    sw.onclick = () => { current = current === "light" ? "dark" : "light"; applyTheme(current); saveTheme(current); };

    const addBtn = (label, fn, cls = "") => {
      const b = document.createElement("button");
      b.textContent = label; if (cls) b.className = cls;
      b.onclick = fn; row.append(b); return b;
    };

    if (text) {
      $("h4").textContent = "Scan successful";
      out.textContent = text;
      const copy = addBtn("Copy", async () => {
        try {
          await navigator.clipboard.writeText(text);
          copy.textContent = "Copied";
        } catch {
          const ta = document.createElement("textarea");
          ta.value = text;
          ta.style.cssText = "position:fixed;opacity:0;pointer-events:none;";
          (document.body || document.documentElement).append(ta);
          ta.select();
          const ok = document.execCommand("copy");
          ta.remove();
          copy.textContent = ok ? "Copied" : "Copy failed";
        }
      });
      const trimmed = text.trim();
      if (/^https?:\/\//i.test(trimmed)) {
        warn.hidden = false;
        warn.textContent = "Check the link before opening it.";
        addBtn("Open link", () => window.open(trimmed, "_blank", "noopener,noreferrer"), "primary");
        addBtn("Scan", () => window.open(virusTotalLink(trimmed), "_blank", "noopener,noreferrer"));
      }
    } else {
      $("h4").textContent = "No result";
      out.textContent = errorMsg; out.classList.add("err");
    }
    addBtn("Close", () => {
      host.remove();
      if (window.__qrResultHost === host) window.__qrResultHost = null;
    });
    window.__qrResultHost?.remove();
    window.__qrResultHost = host;
    document.documentElement.append(host);
    // Capsule shape for the result box; multi-line text gets softer corners so nothing is clipped
    if (out.offsetHeight > 48) out.style.borderRadius = "22px";
  }
})();
