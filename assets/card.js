/* Two cards share this file: the personal one for Vivek and RJ, and a phone-status one Clinton can send out. */
window.CARD = new URLSearchParams(location.search).has('clients') ? {
  h: 1920, stag: [170, 640], year: 1085, size: 270, shift: 170, lines: [
    ['Happy New Year', 1200, '800 82px Overpass', '#fff', 7],
    ['Wishing our clients, our guards and our communities', 1276, '500 38px Overpass', '#fff', 7.7],
    ['a safe and happy 2027.', 1326, '500 38px Overpass', '#fff', 7.7],
    ['Clinton Security Services', 1416, '800 44px Overpass', '#ffd27a', 8.4],
    ['1300 909 664', 1468, '600 38px Overpass', '#ffd27a', 8.4]]
} : {
  h: 1350, stag: [42, 500], year: 768, size: 236, shift: 0, mark: [330, 988, 50], lines: [
    ['Happy New Year, Vivek and RJ', 858, '800 58px Overpass', '#fff', 7],
    ['Thank you for trusting us with your website.', 912, '500 33px Overpass', '#fff', 7.7],
    ['Wishing you and your whole team a safe and happy year.', 955, '500 33px Overpass', '#fff', 7.7],
    ['Saddam, TechsoulPRO', 1024, '700 33px Overpass', '#ffd27a', 8.4, 34]]
};
/* New Year card. Everything is a function of time, so the page and the video match frame for frame. */
(function () {
  const V = window.CARD, W = 1080, H = V.h, HOR = 0.8, YB = V.year, YM = YB - 108, rnd = (s => () => (s = (s * 16807) % 2147483647) / 2147483647)(2027);
  const ease = k => k <= 0 ? 0 : k >= 1 ? 1 : k * k * (3 - 2 * k), cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const sprite = (r, g, b) => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), w = x.createRadialGradient(32, 32, 0, 32, 32, 32); w.addColorStop(0, '#fff'); w.addColorStop(0.14, `rgba(${r},${g},${b},1)`); w.addColorStop(0.32, `rgba(${r},${g},${b},.3)`); w.addColorStop(1, `rgba(${r},${g},${b},0)`); x.fillStyle = w; x.fillRect(0, 0, 64, 64); return c; };
  const GOLD = sprite(255, 190, 66), COL = [GOLD, sprite(120, 200, 255), sprite(255, 128, 84), sprite(240, 240, 255)];
  const SX = 540, SH = V.stag[1], SW = SH * 384 / 582, SY = V.stag[0], CY = SY + SH * 0.5, FS = `900 ${V.size}px Overpass`, img = new Image(); img.src = 'assets/stag.png'; const mark = new Image(); mark.src = 'assets/techsoulpro.png';
  let stag, year;
  const mk = (pts, cx, cy, R) => pts.map(p => { const a = rnd() * 6.283, d = Math.sqrt(rnd()) * R; return { x: p[0], y: p[1], bx: cx + Math.cos(a) * d, by: cy + Math.sin(a) * d, cx, cy, l: rnd() * 0.55, f: rnd() * 6.28, s: 7 + rnd() * 6 }; });
  window.cardReady = Promise.all([document.fonts.load('900 200px Overpass', '2027'), document.fonts.load('500 30px Overpass', 'a'), img.decode(), mark.decode()]).then(() => {
    stag = mk(STAG.map(p => [SX - SW / 2 + p[0] * SW, SY + p[1] * SH]), 540, CY, 520);
    const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d', { willReadFrequently: true }); g.font = FS; g.textAlign = 'center'; g.fillText('2027', 540, YB);
    const d = g.getImageData(0, 0, W, H).data, on = (x, y) => d[(y * W + x) * 4 + 3] > 128, pts = [];
    for (let y = YB - 230; y < YB + 22; y += 5) for (let x = 160; x < 920; x += 5) if (on(x, y)) { const edge = !on(x - 6, y) || !on(x + 6, y) || !on(x, y - 6) || !on(x, y + 6); if (edge || rnd() < 0.2) pts.push([x + rnd() * 2, y + rnd() * 2]); }
    year = mk(pts, 540, YM, 430);
  });
  const SHELLS = [[2.7, 190, 250, 1, 190], [3.3, 900, 200, 2, 200], [5.9, 150, 420, 0, 170], [6.4, 930, 440, 1, 190], [7.6, 210, 170, 2, 190], [8.2, 880, 150, 0, 210], [9.3, 130, 330, 3, 160], [9.9, 950, 330, 2, 170], [11, 200, 200, 0, 200], [11.5, 890, 220, 1, 190]].map(s => ({ t: s[0], x: s[1], y: s[2] + V.shift, c: s[3], R: s[4], p: Array.from({ length: 120 }, () => { const a = rnd() * 6.283, z = rnd() * 2 - 1, q = Math.sqrt(1 - z * z); return [Math.cos(a) * q, z, 0.92 + rnd() * 0.12, rnd() * 6]; }) }));
  const dot = (g, s, x, y, r, a) => { if (a > 0.01) { g.globalAlpha = Math.min(1, a); g.drawImage(s, x - r, y - r, r * 2, r * 2); } };
  const rocket = (g, t, t0, x, y) => { const k = (t - t0 + 0.9) / 0.9; if (k <= 0 || k >= 1) return; for (let i = 0; i < 16; i++) { const q = k - i * 0.018; if (q > 0) dot(g, GOLD, x + Math.sin(q * 9) * 3, H * HOR - (H * HOR - y) * (1 - (1 - q) ** 2), 10 - i * 0.45, 0.9 - i * 0.055); } };
  const gather = (g, L, t, t0, hold) => L.forEach(p => {
    const u = t - t0; if (u < 0) return; const o = 1 - Math.exp(-3.1 * u), x0 = p.cx + (p.bx - p.cx) * o, y0 = p.cy + (p.by - p.cy) * o + 26 * u * u, k = ease((u - 0.65 - p.l) / 1.15), x = x0 + (p.x - x0) * k, y = y0 + (p.y - y0) * k;
    const tw = 0.72 + 0.28 * Math.sin(t * 5 + p.f); dot(g, GOLD, x, y, p.s * (k < 1 ? 1.15 : 0.92), (k < 1 ? 0.85 : tw) * hold);
  });
  window.CARD_LEN = 13;
  window.drawCard = function (cv, t) {
    const g = cv.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
    drawFarm(cv, 0.86 + 0.13 * ease(t / 5.5), { horizon: HOR, spin: t * 0.5, ute: 250, turbines: [0.07, 0.15, 0.85, 0.94] });
    let sh = g.createLinearGradient(0, 0, 0, H * HOR); sh.addColorStop(0, 'rgba(4,9,24,.72)'); sh.addColorStop(0.75, 'rgba(6,12,30,.5)'); sh.addColorStop(1, 'rgba(6,12,30,.1)'); g.fillStyle = sh; g.fillRect(0, 0, W, H * HOR);
    g.globalCompositeOperation = 'lighter';
    // light thrown on the sky and the panels
    const flash = (x, y, r, a, c) => { if (a <= 0) return; const w = g.createRadialGradient(x, y, 0, x, y, r); w.addColorStop(0, `rgba(${c},${a})`); w.addColorStop(1, `rgba(${c},0)`); g.globalAlpha = 1; g.fillStyle = w; g.fillRect(x - r, y - r, r * 2, r * 2); };
    const RGB = ['255,180,70', '90,160,230', '255,110,70', '200,205,240'], f1 = Math.exp(-2.2 * Math.max(0, t - 1.5)) * (t > 1.5), f2 = Math.exp(-2.2 * Math.max(0, t - 4.7)) * (t > 4.7), set = ease((t - 3.2) / 1.2);
    flash(540, CY, 760, 0.5 * f1 + 0.05 * set, RGB[0]); flash(540, YM, 640, 0.4 * f2 + 0.03 * ease((t - 6.3) / 1), RGB[0]); flash(540, H * 0.93, 620, 0.42 * (f1 + f2) + 0.09 * set, RGB[0]);
    rocket(g, t, 1.5, 540, CY); rocket(g, t, 4.7, 540, YM);
    SHELLS.forEach(s => { rocket(g, t, s.t, s.x, s.y); const u = t - s.t; if (u < 0 || u > 2.4) return; flash(s.x, H * 0.92, 380, 0.22 * Math.exp(-2.4 * u), RGB[s.c]); flash(s.x, s.y, s.R * 1.5, 0.3 * Math.exp(-3 * u), RGB[s.c]);
      s.p.forEach(p => { for (let n = 0; n < 5; n++) { const v = u - n * 0.045; if (v <= 0) break; const o = (1 - Math.exp(-2.7 * v)) * s.R * p[2]; dot(g, COL[s.c], s.x + p[0] * o, s.y + p[1] * o + 34 * v * v, 7 - n, (1 - u / 2.4) ** 1.3 * (0.95 - n * 0.17) * (u > 1.1 ? 0.65 + 0.35 * Math.sin(t * 22 + p[3]) : 1)); } }); });
    if (set > 0) { g.globalAlpha = 0.62 * set; g.drawImage(img, SX - SW / 2, SY, SW, SH); }
    gather(g, stag, t, 1.5, 1); gather(g, year, t, 4.7, 1);
    const ys = ease((t - 6.4) / 1); g.globalCompositeOperation = 'source-over'; g.textAlign = 'center'; g.textBaseline = 'alphabetic';
    if (ys > 0) { g.globalCompositeOperation = 'lighter'; g.globalAlpha = 0.8 * ys; g.fillStyle = '#ffb937'; g.font = FS; g.fillText('2027', 540, YB); g.globalCompositeOperation = 'source-over'; }
    const line = (s, y, font, c, t0, dx = 0) => { const k = ease((t - t0) / 0.9); if (k > 0) { g.globalAlpha = k; g.font = font; g.fillStyle = c; g.shadowColor = 'rgba(3,7,20,.9)'; g.shadowBlur = 14; g.fillText(s, 540 + dx, y); g.shadowBlur = 0; } };
    V.lines.forEach(l => line(...l));
    if (V.mark) { const k = ease((t - 8.4) / 0.9); g.globalAlpha = k; if (k > 0) g.drawImage(mark, V.mark[0], V.mark[1], V.mark[2], V.mark[2]); }
    g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
  };
})();
