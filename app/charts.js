// Hand-rolled SVG charts for Singapore in Numbers. No library: each
// function takes a series and returns an SVG string, with value labels
// drawn on the chart so the figure is readable without hovering.

const RED = '#d92b3a';
const NAVY = '#14213d';
const TEAL = '#0e7c7b';
const AMBER = '#e8a317';
const GREY = '#8a94a6';
const LIGHT = '#e8edf3';

function fmt(n) {
  return Number.isInteger(n) ? String(n) : n.toFixed(n < 10 ? 1 : 0);
}

function niceTicks(min, max, count = 4) {
  const span = max - min || 1;
  const step = span / count;
  const mag = 10 ** Math.floor(Math.log10(step));
  const norm = step / mag;
  const nice = norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10;
  const s = nice * mag;
  const lo = Math.floor(min / s) * s;
  const out = [];
  for (let v = lo; v <= max + s * 0.5; v += s) out.push(v);
  return out;
}

// A line chart with points, value labels and a year axis.
export function lineChart(points, opts = {}) {
  const w = opts.width || 640;
  const h = opts.height || 280;
  const padL = 52;
  const padR = 14;
  const padT = 26;
  const padB = 30;
  const values = points.map((p) => p.value);
  let min = Math.min(...values);
  let max = Math.max(...values);
  const pad = (max - min) * 0.15 || 1;
  min -= pad;
  max += pad;
  const xs = (i) => padL + (i * (w - padL - padR)) / (points.length - 1);
  const ys = (v) => padT + ((max - v) * (h - padT - padB)) / (max - min);
  const ticks = niceTicks(min, max);
  let svg = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${opts.label || 'line chart'}">`;
  for (const t of ticks) {
    const y = ys(t);
    svg += `<line x1="${padL}" y1="${y}" x2="${w - padR}" y2="${y}" stroke="${LIGHT}" stroke-width="1"/>`;
    svg += `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="${GREY}">${fmt(t)}</text>`;
  }
  const path = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${xs(i).toFixed(1)},${ys(p.value).toFixed(1)}`).join(' ');
  svg += `<path d="${path}" fill="none" stroke="${opts.color || RED}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
  points.forEach((p, i) => {
    svg += `<circle cx="${xs(i)}" cy="${ys(p.value)}" r="4" fill="#fff" stroke="${opts.color || RED}" stroke-width="2.5"/>`;
    svg += `<text x="${xs(i)}" y="${ys(p.value) - 10}" text-anchor="middle" font-size="11.5" font-weight="600" fill="${NAVY}" paint-order="stroke" stroke="#fff" stroke-width="3">${fmt(p.value)}</text>`;
    svg += `<text x="${xs(i)}" y="${h - 8}" text-anchor="middle" font-size="11.5" fill="${GREY}">${p.year}</text>`;
  });
  return `${svg}</svg>`;
}

// A vertical bar chart. Negative bars hang below the zero line.
export function barChart(points, opts = {}) {
  const w = opts.width || 640;
  const h = opts.height || 280;
  const padL = 52;
  const padR = 14;
  const padT = 26;
  const padB = 30;
  const values = points.map((p) => p.value);
  const min = Math.min(0, ...values);
  const max = Math.max(0, ...values);
  const lo = min - (max - min) * 0.08;
  const hi = max + (max - min) * 0.12;
  const slot = (w - padL - padR) / points.length;
  const bw = Math.min(46, slot * 0.6);
  const ys = (v) => padT + ((hi - v) * (h - padT - padB)) / (hi - lo);
  const zero = ys(0);
  const ticks = niceTicks(lo, hi);
  let svg = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${opts.label || 'bar chart'}">`;
  for (const t of ticks) {
    const y = ys(t);
    svg += `<line x1="${padL}" y1="${y}" x2="${w - padR}" y2="${y}" stroke="${LIGHT}" stroke-width="1"/>`;
    svg += `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="${GREY}">${fmt(t)}</text>`;
  }
  svg += `<line x1="${padL}" y1="${zero}" x2="${w - padR}" y2="${zero}" stroke="${GREY}" stroke-width="1"/>`;
  points.forEach((p, i) => {
    const x = padL + i * slot + (slot - bw) / 2;
    const y = p.value >= 0 ? ys(p.value) : zero;
    const bh = Math.abs(ys(p.value) - zero);
    const color = p.value < 0 ? AMBER : opts.color || RED;
    svg += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw}" height="${Math.max(bh, 2).toFixed(1)}" rx="3" fill="${color}"/>`;
    const ly = p.value >= 0 ? y - 7 : y + bh + 15;
    svg += `<text x="${(x + bw / 2).toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" font-size="11.5" font-weight="600" fill="${NAVY}" paint-order="stroke" stroke="#fff" stroke-width="3">${fmt(p.value)}</text>`;
    svg += `<text x="${(x + bw / 2).toFixed(1)}" y="${h - 8}" text-anchor="middle" font-size="11.5" fill="${GREY}">${p.year}</text>`;
  });
  return `${svg}</svg>`;
}

// A donut chart with a centre label and a legend list beside it.
export function donutChart(items, opts = {}) {
  const size = 220;
  const r = 82;
  const cx = size / 2;
  const cy = size / 2;
  const colors = opts.colors || [RED, TEAL, NAVY, AMBER, GREY];
  const total = items.reduce((s, it) => s + it.share, 0);
  let angle = -90;
  let arcs = '';
  items.forEach((it, i) => {
    const a0 = (angle * Math.PI) / 180;
    const a1 = ((angle + (it.share / total) * 360) * Math.PI) / 180;
    const large = it.share / total > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0);
    const y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1);
    const y1 = cy + r * Math.sin(a1);
    arcs += `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}" fill="none" stroke="${colors[i % colors.length]}" stroke-width="34"/>`;
    angle += (it.share / total) * 360;
  });
  const legend = items
    .map(
      (it, i) =>
        `<li><span class="swatch" style="background:${colors[i % colors.length]}"></span>${it.name} <strong>${it.share}%</strong></li>`,
    )
    .join('');
  return `<div class="donut-wrap">
    <svg viewBox="0 0 ${size} ${size}" role="img" aria-label="${opts.label || 'donut chart'}">
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${LIGHT}" stroke-width="34"/>
      ${arcs}
      <text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="26" font-weight="700" fill="${NAVY}">${opts.centre || ''}</text>
      <text x="${cx}" y="${cy + 18}" text-anchor="middle" font-size="11.5" fill="${GREY}">${opts.centreLabel || ''}</text>
    </svg>
    <ul class="legend">${legend}</ul>
  </div>`;
}

// Horizontal bars for a small breakdown (age structure).
export function hbarChart(items, opts = {}) {
  const rows = items
    .map(
      (it) => `<div class="hbar-row">
        <span class="hbar-label">${it.group}</span>
        <span class="hbar-track"><span class="hbar-fill" style="width:${it.share}%;background:${opts.color || TEAL}"></span></span>
        <span class="hbar-value">${it.share}%</span>
      </div>`,
    )
    .join('');
  return `<div class="hbar-chart" role="img" aria-label="${opts.label || 'horizontal bar chart'}">${rows}</div>`;
}
