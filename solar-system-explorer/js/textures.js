// Procedural Canvas Texture Generator
window.TextureFactory = (function () {
  function createCanvas(w, h) { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; }
  function makeTexture(canvas) { const tex = new THREE.CanvasTexture(canvas); tex.needsUpdate = true; return tex; }
  function drawNoiseDots(ctx, w, h, count, colors, minR, maxR, alpha) {
    ctx.save(); ctx.globalAlpha = alpha;
    for (let i = 0; i < count; i++) {
      ctx.fillStyle = colors[Math.floor(Math.random() * colors.length)];
      ctx.beginPath(); ctx.arc(Math.random() * w, Math.random() * h, minR + Math.random() * (maxR - minR), 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }
  function createPlanetTexture(type) {
    const w = 512, h = 256, c = createCanvas(w, h), ctx = c.getContext("2d");
    if (type === "sun") {
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, "#ffae00"); grad.addColorStop(0.5, "#ff6a00"); grad.addColorStop(1, "#ffae00");
      ctx.fillStyle = grad; ctx.fillRect(0, 0, w, h);
      drawNoiseDots(ctx, w, h, 420, ["#fff3b0", "#ffd166", "#ff5400", "#ff9e00"], 4, 22, 0.45);
    } else if (type === "mercury" || type === "moon" || type === "ceres") {
      ctx.fillStyle = type === "mercury" ? "#9b958e" : (type === "ceres" ? "#7d7771" : "#c7cbd1");
      ctx.fillRect(0, 0, w, h);
      drawNoiseDots(ctx, w, h, 260, ["#6d6964", "#b5b1ab", "#595550", "#dedbd7"], 2, 16, 0.55);
      for (let i = 0; i < 45; i++) {
        ctx.strokeStyle = "rgba(255,255,255,0.28)"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(Math.random() * w, Math.random() * h, 4 + Math.random() * 14, 0, Math.PI * 2); ctx.stroke();
      }
    } else if (type === "venus") {
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, "#e9c46a"); grad.addColorStop(0.5, "#f4a261"); grad.addColorStop(1, "#e76f51");
      ctx.fillStyle = grad; ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 28; i++) {
        ctx.fillStyle = i % 2 === 0 ? "rgba(255,240,190,0.32)" : "rgba(210,120,50,0.28)";
        ctx.fillRect(0, (i / 28) * h, w, 10 + Math.random() * 8);
      }
    } else if (type === "earth") {
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, "#1d4ed8"); grad.addColorStop(0.5, "#0284c7"); grad.addColorStop(1, "#1e40af");
      ctx.fillStyle = grad; ctx.fillRect(0, 0, w, h);
      drawNoiseDots(ctx, w, h, 38, ["#22c55e", "#16a34a", "#4ade80", "#84cc16"], 16, 44, 0.9);
      ctx.fillStyle = "#f0f9ff"; ctx.fillRect(0, 0, w, 18); ctx.fillRect(0, h - 18, w, 18);
      drawNoiseDots(ctx, w, h, 90, ["#ffffff"], 8, 26, 0.35);
    } else if (type === "mars") {
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, "#d95d39"); grad.addColorStop(0.5, "#c1440e"); grad.addColorStop(1, "#9b2c0c");
      ctx.fillStyle = grad; ctx.fillRect(0, 0, w, h);
      drawNoiseDots(ctx, w, h, 220, ["#e76f51", "#8c2f0c", "#f4a261", "#6b2108"], 3, 20, 0.5);
      ctx.fillStyle = "rgba(255,250,245,0.85)"; ctx.fillRect(0, 0, w, 12); ctx.fillRect(0, h - 10, w, 10);
    } else if (type === "jupiter") {
      const bands = ["#d8b589", "#b07d56", "#e6ccb2", "#c87d55", "#f3e5d0", "#9c5a3c", "#d8b589", "#e09f6d"];
      const bandH = h / bands.length;
      bands.forEach((col, i) => { ctx.fillStyle = col; ctx.fillRect(0, i * bandH, w, bandH + 2); });
      drawNoiseDots(ctx, w, h, 140, ["#fff3e0", "#a45a3a", "#e6b89c"], 4, 14, 0.3);
      ctx.fillStyle = "#c94a29"; ctx.beginPath(); ctx.ellipse(w * 0.62, h * 0.62, 34, 20, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#f2b880"; ctx.lineWidth = 4; ctx.stroke();
    } else if (type === "saturn") {
      const bands = ["#f3e5ab", "#e3c584", "#d9b36c", "#f5e8ba", "#cfa55c", "#e6cb8f"];
      const bandH = h / bands.length;
      bands.forEach((col, i) => { ctx.fillStyle = col; ctx.fillRect(0, i * bandH, w, bandH + 2); });
    } else if (type === "uranus") {
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, "#a8f0f0"); grad.addColorStop(0.5, "#67d5e8"); grad.addColorStop(1, "#48bfe3");
      ctx.fillStyle = grad; ctx.fillRect(0, 0, w, h);
    } else if (type === "neptune") {
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, "#2563eb"); grad.addColorStop(0.5, "#1d4ed8"); grad.addColorStop(1, "#1e3a8a");
      ctx.fillStyle = grad; ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 16; i++) { ctx.fillStyle = "rgba(147,197,253,0.22)"; ctx.fillRect(0, Math.random() * h, w, 6 + Math.random() * 8); }
    } else if (type === "pluto") {
      ctx.fillStyle = "#b59b84"; ctx.fillRect(0, 0, w, h);
      drawNoiseDots(ctx, w, h, 140, ["#8c715c", "#d8c3ae", "#6e5544"], 4, 18, 0.55);
      ctx.fillStyle = "#f5ebe0"; ctx.beginPath();
      ctx.arc(w * 0.48, h * 0.5, 24, 0, Math.PI * 2); ctx.arc(w * 0.55, h * 0.5, 24, 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.fillStyle = "#a855f7"; ctx.fillRect(0, 0, w, h);
    }
    return makeTexture(c);
  }
  function createRingTexture(isSaturn) {
    const c = createCanvas(256, 32), ctx = c.getContext("2d");
    const grad = ctx.createLinearGradient(0, 0, 256, 0);
    if (isSaturn) {
      grad.addColorStop(0.0, "rgba(210,180,120,0.0)"); grad.addColorStop(0.15, "rgba(235,208,152,0.85)");
      grad.addColorStop(0.45, "rgba(205,175,115,0.55)"); grad.addColorStop(0.55, "rgba(60,45,30,0.12)");
      grad.addColorStop(0.65, "rgba(245,222,175,0.9)"); grad.addColorStop(0.92, "rgba(210,180,130,0.45)");
      grad.addColorStop(1.0, "rgba(210,180,130,0.0)");
    } else {
      grad.addColorStop(0.0, "rgba(150,235,245,0.0)"); grad.addColorStop(0.4, "rgba(165,240,250,0.45)");
      grad.addColorStop(0.7, "rgba(120,210,230,0.25)"); grad.addColorStop(1.0, "rgba(150,235,245,0.0)");
    }
    ctx.fillStyle = grad; ctx.fillRect(0, 0, 256, 32);
    return makeTexture(c);
  }
  function createGlowTexture(innerColor, outerColor) {
    const c = createCanvas(128, 128), ctx = c.getContext("2d");
    const grad = ctx.createRadialGradient(64, 64, 4, 64, 64, 64);
    grad.addColorStop(0, innerColor); grad.addColorStop(0.35, outerColor); grad.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = grad; ctx.fillRect(0, 0, 128, 128);
    return makeTexture(c);
  }
  return { createPlanetTexture, createRingTexture, createGlowTexture };
})();
