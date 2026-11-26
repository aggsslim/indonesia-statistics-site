// Canvas charts, drawn with plain 2D canvas and no libraries, no network.
// Every chart reads its numbers from the data passed in, scales itself to
// the canvas size, and labels its axes so the figure can be read at a glance.

const INK = '#17324a';
const MUTED = '#5d7285';
const GRID = '#dfe7ec';
const TEAL = '#0e7c7b';
const AMBER = '#e8a13a';
const RED = '#c25b4e';
const BLUE = '#3f7fb8';
const PALETTE = [TEAL, BLUE, AMBER, '#6a9e6a', '#8a6fb8', '#c25b4e', '#4aa3a2', '#7a8ba0', '#b07d3f', '#5d7285'];

function setup(canvas) {
  const ratio = window.devicePixelRatio || 1;
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  const ctx = canvas.getContext('2d');
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  ctx.clearRect(0, 0, width, height);
  ctx.font = '12px system-ui, sans-serif';
  return { ctx, width, height };
}

function niceMax(value) {
  const power = Math.pow(10, Math.floor(Math.log10(value)));
  const scaled = value / power;
  const nice = scaled <= 1 ? 1 : scaled <= 2 ? 2 : scaled <= 3 ? 3 : scaled <= 5 ? 5 : 10;
  return nice * power;
}

function frame(ctx, width, height, pad) {
  ctx.strokeStyle = GRID;
  ctx.lineWidth = 1;
  ctx.fillStyle = MUTED;
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  return { left: pad.left, right: width - pad.right, top: pad.top, bottom: height - pad.bottom };
}

// Vertical bars: points are { label, value }.
export function drawBars(canvas, points, options = {}) {
  const { ctx, width, height } = setup(canvas);
  const pad = { left: 44, right: 12, top: 10, bottom: 26 };
  const box = frame(ctx, width, height, pad);
  const max = niceMax(Math.max(...points.map((p) => p.value)) * 1.05);
  const min = options.min !== undefined ? options.min : 0;
  const span = max - min;
  const plotW = box.right - box.left;
  const plotH = box.bottom - box.top;
  const steps = 4;
  for (let i = 0; i <= steps; i += 1) {
    const v = min + (span * i) / steps;
    const y = box.bottom - (plotH * i) / steps;
    ctx.strokeStyle = GRID;
    ctx.beginPath();
    ctx.moveTo(box.left, y);
    ctx.lineTo(box.right, y);
    ctx.stroke();
    ctx.fillText(formatValue(v, options), box.left - 6, y);
  }
  const slot = plotW / points.length;
  const barW = Math.min(46, slot * 0.62);
  const zeroY = box.bottom - ((0 - min) / span) * plotH;
  points.forEach((p, i) => {
    const x = box.left + slot * i + (slot - barW) / 2;
    const h = ((p.value - min) / span) * plotH;
    const y = box.bottom - h;
    ctx.fillStyle = p.value < 0 ? RED : options.color || TEAL;
    if (p.value < 0) ctx.fillRect(x, zeroY, barW, y - zeroY);
    else ctx.fillRect(x, y, barW, zeroY - y);
    ctx.fillStyle = INK;
    ctx.textAlign = 'center';
    // With many bars the value labels would collide, so label every other one.
    if (points.length <= 8 || i % 2 === 0) {
      ctx.fillText(formatValue(p.value, options), x + barW / 2, p.value < 0 ? y + 12 : y - 8);
    }
    ctx.fillStyle = MUTED;
    ctx.fillText(String(p.label), x + barW / 2, box.bottom + 16);
  });
  // Zero line when values go negative.
  if (min < 0) {
    ctx.strokeStyle = '#9fb2c0';
    ctx.beginPath();
    ctx.moveTo(box.left, zeroY);
    ctx.lineTo(box.right, zeroY);
    ctx.stroke();
  }
}

// Line chart with dots: points are { label, value }.
export function drawLine(canvas, points, options = {}) {
  const { ctx, width, height } = setup(canvas);
  const pad = { left: 44, right: 16, top: 14, bottom: 26 };
  const box = frame(ctx, width, height, pad);
  const values = points.map((p) => p.value);
  const hi = Math.max(...values);
  const lo = Math.min(...values);
  const max = options.max !== undefined ? options.max : niceMax(hi + (hi - lo) * 0.15);
  const min = options.min !== undefined ? options.min : Math.min(0, Math.floor((lo - (hi - lo) * 0.15) * 10) / 10);
  const span = max - min || 1;
  const plotW = box.right - box.left;
  const plotH = box.bottom - box.top;
  const steps = 4;
  for (let i = 0; i <= steps; i += 1) {
    const v = min + (span * i) / steps;
    const y = box.bottom - (plotH * i) / steps;
    ctx.strokeStyle = GRID;
    ctx.beginPath();
    ctx.moveTo(box.left, y);
    ctx.lineTo(box.right, y);
    ctx.stroke();
    ctx.fillStyle = MUTED;
    ctx.textAlign = 'right';
    ctx.fillText(formatValue(v, options), box.left - 6, y);
  }
  const xAt = (i) => box.left + (plotW * i) / (points.length - 1);
  const yAt = (v) => box.bottom - ((v - min) / span) * plotH;
  ctx.strokeStyle = options.color || TEAL;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  points.forEach((p, i) => {
    if (i === 0) ctx.moveTo(xAt(i), yAt(p.value));
    else ctx.lineTo(xAt(i), yAt(p.value));
  });
  ctx.stroke();
  points.forEach((p, i) => {
    ctx.fillStyle = options.color || TEAL;
    ctx.beginPath();
    ctx.arc(xAt(i), yAt(p.value), 3.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = INK;
    ctx.textAlign = 'center';
    ctx.fillText(formatValue(p.value, options), xAt(i), yAt(p.value) - 10);
    ctx.fillStyle = MUTED;
    ctx.fillText(String(p.label), xAt(i), box.bottom + 16);
  });
}

// Donut chart: slices are { label, value }. Labels sit beside the ring.
export function drawDonut(canvas, slices, options = {}) {
  const { ctx, width, height } = setup(canvas);
  const total = slices.reduce((sum, s) => sum + s.value, 0);
  const cx = options.legend === false ? width / 2 : Math.min(120, width * 0.28);
  const cy = height / 2;
  const radius = Math.min(height / 2 - 14, 92);
  let angle = -Math.PI / 2;
  slices.forEach((s, i) => {
    const sweep = (s.value / total) * Math.PI * 2;
    ctx.fillStyle = PALETTE[i % PALETTE.length];
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, radius, angle, angle + sweep);
    ctx.closePath();
    ctx.fill();
    angle += sweep;
  });
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(cx, cy, radius * 0.55, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = INK;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = 'bold 15px system-ui, sans-serif';
  ctx.fillText(options.centre || '', cx, cy - 8);
  ctx.font = '11px system-ui, sans-serif';
  ctx.fillStyle = MUTED;
  ctx.fillText(options.centreSub || '', cx, cy + 10);
  if (options.legend === false) return;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  const legendX = cx + radius + 18;
  let y = 14;
  const lineH = Math.max(18, (height - 20) / slices.length);
  slices.forEach((s, i) => {
    ctx.fillStyle = PALETTE[i % PALETTE.length];
    ctx.fillRect(legendX, y - 5, 10, 10);
    ctx.fillStyle = INK;
    ctx.font = '12px system-ui, sans-serif';
    const label = `${s.label} — ${s.value.toFixed(1)}%`;
    ctx.fillText(label.length > 40 ? `${label.slice(0, 39)}…` : label, legendX + 16, y);
    y += lineH;
  });
}

// Horizontal bars: rows are { label, value }.
export function drawHBars(canvas, rows, options = {}) {
  const { ctx, width, height } = setup(canvas);
  const pad = { left: 150, right: 56, top: 8, bottom: 8 };
  const max = niceMax(Math.max(...rows.map((r) => r.value)) * 1.05);
  const plotW = width - pad.left - pad.right;
  const slot = (height - pad.top - pad.bottom) / rows.length;
  const barH = Math.min(22, slot * 0.55);
  rows.forEach((r, i) => {
    const y = pad.top + slot * i + (slot - barH) / 2;
    ctx.fillStyle = MUTED;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(r.label.length > 22 ? `${r.label.slice(0, 21)}…` : r.label, pad.left - 8, y + barH / 2);
    ctx.fillStyle = GRID;
    ctx.fillRect(pad.left, y, plotW, barH);
    ctx.fillStyle = options.color || BLUE;
    ctx.fillRect(pad.left, y, (r.value / max) * plotW, barH);
    ctx.fillStyle = INK;
    ctx.textAlign = 'left';
    ctx.fillText(formatValue(r.value, options), pad.left + (r.value / max) * plotW + 6, y + barH / 2);
  });
}

function formatValue(v, options) {
  if (options.format === 'percent') return `${Number(v.toFixed(1))}%`;
  if (options.format === 'millions') return `${Number(v.toFixed(1))}m`;
  if (options.format === 'trillions') return `Rp${Number(v.toFixed(0))}tn`;
  return String(Number(v.toFixed(2)));
}
