// Hearth charts: hand-rolled SVG, no library. A donut shows where the
// month's spending went; a grouped bar chart compares income and spending
// across the last six months. Both are pure functions of numbers in,
// SVG strings out, so they render identically on desktop and phone.

export function money(n) {
  const sign = n < 0 ? '−' : '';
  return sign + '$' + Math.abs(n).toLocaleString('en-US');
}

export function donutChart(slices, size = 220) {
  const total = slices.reduce((sum, s) => sum + s.value, 0);
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 18;
  const hole = r - 26;
  if (total <= 0) {
    return `<svg viewBox="0 0 ${size} ${size}" role="img" aria-label="No spending yet" class="donut"><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#e7dfd2" stroke-width="26"/><text x="${cx}" y="${cy}" text-anchor="middle" class="donut-center">$0</text></svg>`;
  }
  let angle = -Math.PI / 2;
  let paths = '';
  for (const s of slices) {
    const frac = s.value / total;
    const a0 = angle;
    const a1 = angle + frac * Math.PI * 2;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0);
    const y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1);
    const y1 = cy + r * Math.sin(a1);
    paths += `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}" fill="none" stroke="${s.color}" stroke-width="26"/>`;
    angle = a1;
  }
  return `<svg viewBox="0 0 ${size} ${size}" role="img" aria-label="Spending by category" class="donut">${paths}<circle cx="${cx}" cy="${cy}" r="${hole}" fill="#fffdf8"/><text x="${cx}" y="${cy - 4}" text-anchor="middle" class="donut-center">${money(total)}</text><text x="${cx}" y="${cy + 18}" text-anchor="middle" class="donut-sub">spent in Nov</text></svg>`;
}

export function monthlyBars(history, width = 640, height = 210) {
  const max = Math.max(...history.map((h) => h.income));
  const padL = 8;
  const padB = 26;
  const padT = 12;
  const plotH = height - padB - padT;
  const slot = (width - padL * 2) / history.length;
  const barW = Math.min(26, slot / 3.4);
  let out = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Income versus spending, last six months" class="bars">`;
  history.forEach((h, i) => {
    const x = padL + i * slot + slot / 2;
    const ih = (h.income / max) * plotH;
    const sh = (h.spent / max) * plotH;
    const y0 = padT + plotH;
    out += `<rect x="${(x - barW - 3).toFixed(1)}" y="${(y0 - ih).toFixed(1)}" width="${barW}" height="${ih.toFixed(1)}" rx="3" fill="#1e5c46"/>`;
    out += `<rect x="${(x + 3).toFixed(1)}" y="${(y0 - sh).toFixed(1)}" width="${barW}" height="${sh.toFixed(1)}" rx="3" fill="#e8a13a"/>`;
    out += `<text x="${x.toFixed(1)}" y="${height - 8}" text-anchor="middle" class="bar-label">${h.month}</text>`;
  });
  out += `<line x1="${padL}" y1="${padT + plotH}" x2="${width - padL}" y2="${padT + plotH}" stroke="#d8cfbe" stroke-width="1"/></svg>`;
  return out;
}

export function progressBar(frac, color) {
  const pct = Math.max(0, Math.min(100, Math.round(frac * 100)));
  const over = frac > 1;
  return `<div class="bar-track" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><div class="bar-fill${over ? ' over' : ''}" style="width:${Math.min(100, pct)}%;background:${color}"></div></div>`;
}
