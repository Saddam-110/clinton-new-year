/* Solar farm scene: single-axis trackers follow the sun as t goes from 0 (first light) to 1 (night). */
(function () {
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const mix = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
  const css = (c, a = 1) => `rgba(${c.map(Math.round).join(',')},${a})`;
  const K = [
    [0, '#2b4a78', '#f7bd7c', '#6d4d35'], [0.22, '#1f6299', '#cfe4ee', '#a87c4b'], [0.5, '#1c69a8', '#cde6f2', '#b98a52'],
    [0.76, '#2f3f70', '#f3995a', '#7d5136'], [0.86, '#182848', '#6f5a72', '#3e3231'], [1, '#0b1830', '#243a58', '#24262b']
  ].map(k => [k[0], hex(k[1]), hex(k[2]), hex(k[3])]);
  const at = t => { let i = 0; while (i < K.length - 2 && t > K[i + 1][0]) i++; const a = K[i], b = K[i + 1], k = Math.min(1, Math.max(0, (t - a[0]) / (b[0] - a[0]))); return [1, 2, 3].map(n => mix(a[n], b[n], k)); };

  window.drawFarm = function (cv, t, o = {}) {
    const g = cv.getContext('2d'), W = cv.width, H = cv.height, hor = H * (o.horizon || 0.66), [top, low, soil] = at(t);
    const dark = Math.min(1, Math.max(0, (t - 0.74) / 0.2)), px = Math.max(1, Math.min(W, H) / 700);
    let s = g.createLinearGradient(0, 0, 0, hor); s.addColorStop(0, css(top)); s.addColorStop(0.5, css(mix(top, low, 0.16))); s.addColorStop(1, css(low));
    g.fillStyle = s; g.fillRect(0, 0, W, hor + 1);
    if (dark > 0.3) for (let i = 0; i < 70; i++) { g.fillStyle = `rgba(255,255,255,${(dark - 0.3) * (0.25 + (i % 5) * 0.12)})`; g.fillRect((i * 7919 % 997) / 997 * W, (i * 6101 % 991) / 991 * hor * 0.85, px * 1.6, px * 1.6); }
    // sun
    const p = t / 0.8, sr = o.sunR || Math.min(W, H) * 0.055, sx = o.sunX != null ? o.sunX : W * (0.1 + 0.8 * p), sy = o.sunY != null ? o.sunY : hor - Math.sin(Math.PI * Math.min(1, p)) * H * 0.46 + (p > 1 ? (p - 1) * H : 0);
    if (p < 1.12) {
      const w = g.createRadialGradient(sx, sy, 0, sx, sy, sr * (o.glow || 6)); w.addColorStop(0, 'rgba(255,214,150,.75)'); w.addColorStop(1, 'rgba(255,190,130,0)'); g.fillStyle = w; g.fillRect(0, 0, W, hor);
      g.save(); g.beginPath(); g.rect(0, 0, W, hor); g.clip(); g.fillStyle = '#ffd35c'; g.beginPath(); g.arc(sx, sy, sr, 0, 7); g.fill(); g.restore();
    }
    if (o.behind) o.behind(g, W, H, hor);
    // distant ridge and turbines
    g.fillStyle = css(mix(mix(low, soil, 0.45), [20, 40, 60], 0.25)); g.beginPath(); g.moveTo(0, hor + 1);
    for (let x = 0; x <= W; x += W / 60) g.lineTo(x, hor - H * 0.012 - (Math.sin(x / W * 9) + Math.sin(x / W * 23 + 2) * 0.5 + 1.5) * H * 0.008); g.lineTo(W, hor + 1); g.fill();
    const tw = css(mix([250, 252, 255], [70, 88, 112], dark)); g.strokeStyle = tw; g.lineCap = 'round';
    (o.turbines || [0.62, 0.7, 0.77, 0.86, 0.94]).forEach((f, i) => { const x = W * f, h = H * (0.1 + (i % 3) * 0.018), y = hor - h; g.lineWidth = px * 2.2; g.beginPath(); g.moveTo(x, hor - H * 0.01); g.lineTo(x, y); g.stroke(); g.lineWidth = px * 1.7; for (let b = 0; b < 3; b++) { const a = (o.spin || 0) + i + b * 2.094; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * h * 0.52, y + Math.sin(a) * h * 0.52); g.stroke(); } if (dark > 0.5) { g.fillStyle = `rgba(255,70,60,${dark})`; g.beginPath(); g.arc(x, y, px * 2.2, 0, 7); g.fill(); } });
    // ground
    s = g.createLinearGradient(0, hor, 0, H); s.addColorStop(0, css(mix(soil, low, 0.3))); s.addColorStop(0.35, css(soil)); s.addColorStop(1, css(mix(soil, [20, 14, 10], 0.35))); g.fillStyle = s; g.fillRect(0, hor, W, H - hor);
    // trackers in simple perspective
    const F = Math.max(W * 0.55, H * 0.75), cam = 3.1, hp = 1.75, hw = 1.75, gap = 6.6, P = (x, y, z) => [W * (o.vx || 0.5) + F * x / z, hor + F * (cam - y) / z];
    const th = t < 0.8 ? -0.85 + 1.7 * p : 0.85 * Math.max(0, 1 - (t - 0.8) / 0.12), ca = Math.cos(th) * hw, sa = Math.sin(th) * hw;
    const face = mix(mix(hex('#173a63'), low, 0.22), [10, 20, 38], dark * 0.7), under = mix(mix([120, 128, 136], soil, 0.35), [18, 24, 34], dark * 0.75), Z = [];
    for (let z = 6.2; z < 170; z *= 1.17) Z.push(z);
    const rows = []; for (let i = -17; i < 17; i++) rows.push((i + 0.5) * gap); rows.sort((a, b) => Math.abs(b) - Math.abs(a));
    rows.forEach(x => { for (let j = Z.length - 2; j >= 0; j--) {
      const z0 = Z[j], z1 = Z[j + 1] * 0.985, l = [x - ca, hp + sa], r = [x + ca, hp - sa];
      const q = [P(l[0], l[1], z0), P(r[0], r[1], z0), P(r[0], r[1], z1), P(l[0], l[1], z1)]; if (Math.max(...q.map(v => v[0])) < 0 || Math.min(...q.map(v => v[0])) > W) continue;
      const a = P(x, 0, z0), b = P(x, hp, z0); g.strokeStyle = css(mix([70, 66, 62], [16, 18, 24], dark)); g.lineWidth = Math.max(0.6, F * 0.11 / z0); g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke();
      const topSide = Math.sin(th) * (0 - x) + Math.cos(th) * (cam - hp) > 0, far = Math.min(0.55, z0 / 260);
      g.fillStyle = css(mix(topSide ? face : under, low, far)); g.beginPath(); q.forEach((v, n) => n ? g.lineTo(...v) : g.moveTo(...v)); g.closePath(); g.fill();
      if (z0 < 60) { g.strokeStyle = topSide ? `rgba(210,228,242,${0.34 * (1 - dark * 0.7)})` : 'rgba(20,24,30,.22)'; g.lineWidth = Math.max(0.5, px * 0.8); for (let c = 0; c <= 4; c++) { const k = c / 4, m = (u, v) => [u[0] + (v[0] - u[0]) * k, u[1] + (v[1] - u[1]) * k]; g.beginPath(); g.moveTo(...m(q[0], q[1])); g.lineTo(...m(q[3], q[2])); g.stroke(); } g.beginPath(); g.moveTo(...q[0]); g.lineTo(...q[1]); g.stroke(); }
    } });
    // patrol ute on the perimeter track, driven by t
    const d = (t - 0.66) / 0.34; if (d > 0 && !o.noUte) {
      const L = o.ute || Math.min(W * 0.34, H * 0.42), u = L / 100, X = -L * 1.1 + d * (W * 0.62 + L * 0.5), Y = H - 9 * u, q = (x, y) => [X + x * u, Y - y * u];
      g.fillStyle = css(mix(soil, [12, 10, 12], 0.35 + dark * 0.35)); g.fillRect(0, Y - 3 * u, W, H - Y + 3 * u);
      if (dark > 0) { const b = g.createLinearGradient(...q(98, 14), ...q(250, 10)); b.addColorStop(0, `rgba(255,240,196,${0.72 * dark})`); b.addColorStop(1, 'rgba(255,240,196,0)'); g.fillStyle = b; g.beginPath(); g.moveTo(...q(98, 17)); g.lineTo(...q(260, 40)); g.lineTo(...q(260, -9)); g.lineTo(...q(98, 11)); g.fill(); }
      const body = mix([176, 184, 190], [84, 94, 108], dark); g.fillStyle = css(body); g.beginPath(); [[1, 8], [1, 25], [35, 25], [37, 41], [62, 41], [74, 27], [95, 25], [99, 21], [99, 8]].forEach((v, n) => n ? g.lineTo(...q(...v)) : g.moveTo(...q(...v))); g.closePath(); g.fill();
      g.fillStyle = css(mix([44, 58, 72], [16, 24, 36], dark)); g.beginPath(); [[39.5, 27], [40.5, 38.5], [51, 38.5], [51, 27]].forEach((v, n) => n ? g.lineTo(...q(...v)) : g.moveTo(...q(...v))); g.fill(); g.beginPath(); [[53, 27], [53, 38.5], [61, 38.5], [70.5, 27]].forEach((v, n) => n ? g.lineTo(...q(...v)) : g.moveTo(...q(...v))); g.fill();
      g.fillStyle = '#e9f03a'; g.fillRect(...q(1, 18), 97 * u, 2.6 * u); g.fillStyle = '#10151c'; g.font = `800 ${5.2 * u}px Overpass, sans-serif`; g.fillText('SECURITY', ...q(42, 9.5));
      [[19, 8], [80, 8]].forEach(v => { g.fillStyle = '#14171c'; g.beginPath(); g.arc(...q(...v), 8 * u, 0, 7); g.fill(); g.fillStyle = '#8b939b'; g.beginPath(); g.arc(...q(...v), 4 * u, 0, 7); g.fill(); });
      g.fillStyle = '#f5b82a'; g.fillRect(...q(46, 44), 9 * u, 3 * u); if (dark > 0) { const a = q(50, 43), w = g.createRadialGradient(...a, 0, ...a, 20 * u); w.addColorStop(0, `rgba(255,186,50,${0.6 * dark})`); w.addColorStop(1, 'rgba(255,186,50,0)'); g.fillStyle = w; g.fillRect(a[0] - 20 * u, a[1] - 20 * u, 40 * u, 40 * u); g.fillStyle = '#fff6d8'; g.fillRect(...q(96, 17), 3 * u, 4 * u); }
    }
  };
})();
