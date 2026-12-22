// The map, drawn on a canvas: counties, hill shading, the race, the train, each day's ride and the places.
// Used twice: behind the story (js/story.js moves it as you scroll) and full screen (js/explore.js).

import { MAP } from './map-data.js';
import { RIVERS, LAKES } from './water-data.js';

/* ---------- Projection (the same as the Triv-ia UK map) ---------- */

const RAD = Math.PI / 180;
export const KM = 1 / 0.6973; // map units in a kilometre
export function project([lat, lon]) {
  const { centre: [lon0, lat0], scale, minX, minY } = MAP.projection;
  const l = (lon - lon0) * RAD, p = lat * RAD;
  const s0 = Math.sin(lat0 * RAD), c0 = Math.cos(lat0 * RAD);
  const k = Math.sqrt(2 / (1 + s0 * Math.sin(p) + c0 * Math.cos(p) * Math.cos(l)));
  const x = k * Math.cos(p) * Math.sin(l);
  const y = -k * (c0 * Math.sin(p) - s0 * Math.cos(p) * Math.cos(l));
  return [(x - minX) * scale, (y - minY) * scale];
}

const other = new Path2D(MAP.other);
const counties = new Path2D(Object.values(MAP.areas).join(''));
const rivers = new Path2D(RIVERS), lakes = new Path2D(LAKES);

/* ---------- Lines ---------- */

/** A line's points in map units, with how far along each one is (0 to 1). */
export function prepare(points) {
  const pts = points.map(project);
  const along = [0];
  for (let i = 1; i < pts.length; i++) along.push(along[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const total = along[along.length - 1];
  return { pts, along: along.map(d => d / total) };
}

/** The point a fraction of the way along a prepared line. */
export function pointAt({ pts, along }, f) {
  if (f <= 0) return pts[0];
  if (f >= 1) return pts[pts.length - 1];
  let lo = 0, hi = along.length - 1;
  while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (along[mid] <= f) lo = mid; else hi = mid; }
  const t = (f - along[lo]) / (along[hi] - along[lo] || 1);
  return [pts[lo][0] + (pts[hi][0] - pts[lo][0]) * t, pts[lo][1] + (pts[hi][1] - pts[lo][1]) * t];
}

export const boxOf = pts => pts.reduce((b, [x, y]) => [Math.min(b[0], x), Math.min(b[1], y), Math.max(b[2], x), Math.max(b[3], y)],
  [Infinity, Infinity, -Infinity, -Infinity]);

/* ---------- Hill shading ---------- */

/** Turns the grey picture (128 is flat) into see-through black shade and white light, which suits light and dark. */
async function loadRelief(src) {
  const img = new Image();
  img.src = src;
  await img.decode();
  const c = document.createElement('canvas');
  c.width = img.naturalWidth;
  c.height = img.naturalHeight;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(img, 0, 0);
  const data = ctx.getImageData(0, 0, c.width, c.height);
  const d = data.data;
  for (let i = 0; i < d.length; i += 4) {
    const v = d[i] - 128;
    d[i] = d[i + 1] = d[i + 2] = v < 0 ? 0 : 255;
    d[i + 3] = Math.abs(v) < 4 ? 0 : Math.abs(v) * 1.25;
  }
  ctx.putImageData(data, 0, 0);
  return createImageBitmap ? createImageBitmap(c) : c;
}

/* ---------- The map ---------- */

const COLOURS = ['sea', 'water', 'land', 'land-other', 'county', 'coast', 'stage', 'bike', 'train', 'train-gap', 'start', 'camp', 'finish', 'bg', 'ink', 'text'];
const FONT = '"Figtree", "Helvetica Neue", Helvetica, Arial, sans-serif';

export class TripMap {
  /** `lines`: id → { kind, points }. `places`: the squares. `relief`: { src, box }. `onReady` runs when there's more to draw. */
  constructor(canvas, { lines, places, relief }, onReady = () => {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d', { alpha: false });
    this.lines = Object.fromEntries(Object.entries(lines).map(([id, { kind, points }]) => [id, { kind, ...prepare(points) }]));
    this.places = places.map(p => ({ ...p, xy: project(p.at) }));
    this.inset = { top: 0, right: 0, bottom: 0, left: 0 };
    this.readColours();
    matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { this.readColours(); onReady(); });
    if (relief) loadRelief(relief.src).then(img => { this.relief = { img, box: relief.box }; onReady(); }, () => {});
    document.fonts?.ready.then(onReady);
    this.resize();
  }

  readColours() {
    const css = getComputedStyle(document.documentElement);
    this.colour = Object.fromEntries(COLOURS.map(c => [c, css.getPropertyValue(`--${c}`).trim()]));
  }

  resize() {
    const r = this.canvas.getBoundingClientRect();
    this.w = Math.max(1, r.width);
    this.h = Math.max(1, r.height);
    this.dpr = Math.min(2, window.devicePixelRatio || 1);
    this.canvas.width = Math.round(this.w * this.dpr);
    this.canvas.height = Math.round(this.h * this.dpr);
  }

  /** The clear part of the map, in pixels: what isn't under the header, the profile or the text column. */
  get clear() {
    const { top, right, bottom, left } = this.inset;
    return { w: this.w - left - right, h: this.h - top - bottom, cx: (left + this.w - right) / 2, cy: (top + this.h - bottom) / 2 };
  }

  /** The camera that fits a box of the map (in map units) into the clear part. A camera is a
   *  point on the map (x, y), where on the screen that point goes (cx, cy), and map units per pixel (k). */
  fit([x0, y0, x1, y1], pad = 44) {
    const { w, h, cx, cy } = this.clear;
    return { x: (x0 + x1) / 2, y: (y0 + y1) / 2, cx, cy, k: Math.max((x1 - x0) / Math.max(80, w - pad * 2), (y1 - y0) / Math.max(80, h - pad * 2), 0.02) };
  }

  /** The camera centred on a point, `km` across the clear part's shorter side. */
  over([x, y], km) {
    const { w, h, cx, cy } = this.clear;
    return { x, y, cx, cy, k: km * KM / Math.min(w, h) };
  }

  toScreen([x, y]) {
    const { cam } = this;
    return [(x - cam.x) / cam.k + cam.cx, (y - cam.y) / cam.k + cam.cy];
  }

  toMap([sx, sy]) {
    const { cam } = this;
    return [(sx - cam.cx) * cam.k + cam.x, (sy - cam.cy) * cam.k + cam.y];
  }

  /**
   * Draws the map. `drawn`: line id → how much of it is done, 0 to 1 (the rest is faint; missing means hidden).
   * `rider` and `peloton`: { line, at }. `label`: { at: [lat, lon], text, side }, a name shown for the moment.
   */
  draw(cam, { drawn = {}, rider, peloton, label, selected } = {}) {
    const { ctx, dpr, colour: c } = this;
    this.cam = cam;
    const { cx, cy } = cam;
    const s = dpr / cam.k;
    const world = () => ctx.setTransform(s, 0, 0, s, cx * dpr - cam.x * s, cy * dpr - cam.y * s);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = c.sea;
    ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    world();
    ctx.lineJoin = ctx.lineCap = 'round';
    ctx.fillStyle = c['land-other'];
    ctx.fill(other);
    // The coast: a thick line whose inner half the counties then cover
    ctx.strokeStyle = c.coast;
    ctx.lineWidth = 3.5 * cam.k;
    ctx.stroke(counties);
    ctx.fillStyle = c.land;
    ctx.fill(counties);
    ctx.strokeStyle = c.county;
    ctx.lineWidth = cam.k;
    ctx.stroke(counties);
    if (this.relief) {
      const [x0, y0, x1, y1] = this.relief.box;
      ctx.drawImage(this.relief.img, x0, y0, x1 - x0, y1 - y0);
    }
    ctx.strokeStyle = ctx.fillStyle = c.water;
    ctx.lineWidth = Math.max(1, Math.min(4, 0.35 / cam.k)) * cam.k;
    ctx.stroke(rivers);
    ctx.fill(lakes);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    for (const kind of ['race', 'train', 'bike']) {
      for (const [id, line] of Object.entries(this.lines)) {
        if (line.kind === kind && drawn[id] !== undefined) this.drawLine(line, drawn[id], id === selected);
      }
    }
    this.boxes = [];
    this.taken = [];
    if (label) this.drawLabel(label);
    for (const p of this.places) this.drawPlace(p, p.id === selected);
    if (peloton) this.drawDot(pointAt(this.lines[peloton.line], peloton.at), c.stage, 9);
    if (rider) this.drawDot(pointAt(this.lines[rider.line], rider.at), c.bike, 9);
  }

  trace(line, from, to) {
    const { ctx } = this;
    ctx.beginPath();
    ctx.moveTo(...this.toScreen(pointAt(line, from)));
    for (let i = 0; i < line.pts.length; i++) {
      if (line.along[i] > from && line.along[i] < to) ctx.lineTo(...this.toScreen(line.pts[i]));
    }
    ctx.lineTo(...this.toScreen(pointAt(line, to)));
  }

  stroke(colour, width, dash = [], cap = 'round') {
    const { ctx } = this;
    ctx.strokeStyle = colour;
    ctx.lineWidth = width;
    ctx.lineCap = cap;
    ctx.setLineDash(dash);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  drawLine(line, done, selected) {
    const { colour: c } = this;
    if (selected) { this.trace(line, 0, 1); this.stroke(c.camp, 14); }
    if (line.kind === 'race') {
      if (done < 1) { this.trace(line, done, 1); this.stroke(c.ink, 1.5, [2, 5]); }
      if (done > 0) { this.trace(line, 0, done); this.stroke('#000', 9); this.stroke(c.stage, 5); }
    } else if (line.kind === 'train') {
      if (done > 0) { this.trace(line, 0, done); this.stroke(c.train, 6, [], 'butt'); this.stroke(c['train-gap'], 2.5, [7, 7], 'butt'); }
    } else {
      if (done < 1) { this.trace(line, done, 1); this.stroke(c.bike, 4, [0, 9]); }
      if (done > 0) { this.trace(line, 0, done); this.stroke(c.land, 8); this.stroke(c.bike, 5); }
    }
  }

  drawPlace(p, selected) {
    const { ctx, colour: c } = this;
    const [x, y] = this.toScreen(p.xy);
    if (x < -80 || y < -40 || x > this.w + 80 || y > this.h + 40) return;
    // Zoomed out, a place that would sit on top of another waits until there's room for both
    if (!selected && this.boxes.some(b => Math.hypot(b.x - x, b.y - y) < 30)) return;
    this.boxes.push({ id: p.id, x, y });
    if (selected) { ctx.strokeStyle = c.camp; ctx.lineWidth = 4; ctx.strokeRect(x - 17, y - 17, 34, 34); }
    ctx.fillStyle = c[p.kind];
    ctx.fillRect(x - 12, y - 12, 24, 24);
    ctx.strokeStyle = '#000';
    ctx.lineWidth = 3;
    ctx.lineJoin = 'miter';
    ctx.strokeRect(x - 12, y - 12, 24, 24);
    ctx.fillStyle = '#000';
    this.icon(p.kind, x, y);
    this.text(p.label, x, y, p.side || 'below', 20);
  }

  /** Start: a flag. Camp: a tent. Finish: a star. */
  icon(kind, x, y) {
    const { ctx } = this;
    ctx.beginPath();
    if (kind === 'camp') { ctx.moveTo(x, y - 6); ctx.lineTo(x + 7, y + 6); ctx.lineTo(x + 2.2, y + 6); ctx.lineTo(x, y + 1.5); ctx.lineTo(x - 2.2, y + 6); ctx.lineTo(x - 7, y + 6); }
    else if (kind === 'start') { ctx.rect(x - 5, y - 7, 2.5, 14); ctx.moveTo(x - 2.5, y - 7); ctx.lineTo(x + 6, y - 3); ctx.lineTo(x - 2.5, y + 1); }
    else for (let i = 0; i < 10; i++) { const r = i % 2 ? 3 : 7.5, a = i * Math.PI / 5 - Math.PI / 2; ctx.lineTo(x + r * Math.cos(a), y + 0.5 + r * Math.sin(a)); }
    ctx.closePath();
    ctx.fill();
  }

  text(text, x, y, side, gap) {
    const { ctx, colour: c } = this;
    ctx.font = `900 15px ${FONT}`;
    ctx.textBaseline = 'middle';
    ctx.textAlign = { right: 'left', left: 'right' }[side] || 'center';
    const dx = { right: gap, left: -gap }[side] || 0, dy = { below: gap + 5, above: -gap - 4 }[side] || 0;
    // Two names never sit on top of each other: the first one drawn wins
    const w = ctx.measureText(text).width, left = x + dx - (side === 'right' ? 0 : side === 'left' ? w : w / 2);
    const box = [left, y + dy - 10, left + w, y + dy + 10];
    if (this.taken.some(b => box[0] < b[2] && box[2] > b[0] && box[1] < b[3] && box[3] > b[1])) return;
    this.taken.push(box);
    ctx.lineJoin = 'round';
    ctx.strokeStyle = c.land;
    ctx.lineWidth = 5;
    ctx.strokeText(text, x + dx, y + dy);
    ctx.fillStyle = c.text;
    ctx.fillText(text, x + dx, y + dy);
  }

  drawLabel({ at, text, side = 'above' }) {
    const { ctx, colour: c } = this;
    const [x, y] = this.toScreen(project(at));
    ctx.beginPath();
    ctx.arc(x, y, 5, 0, 7);
    ctx.fillStyle = c.bg;
    ctx.fill();
    ctx.strokeStyle = c.ink;
    ctx.lineWidth = 3;
    ctx.stroke();
    this.text(text, x, y, side, 14);
  }

  drawDot(at, colour, r) {
    const { ctx } = this;
    const [x, y] = this.toScreen(at);
    ctx.beginPath();
    ctx.arc(x, y, r, 0, 7);
    ctx.fillStyle = colour;
    ctx.fill();
    ctx.strokeStyle = '#000';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x, y, r + 2.5, 0, 7);
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  /** The place or line nearest a tap, if it's close enough. */
  hit(sx, sy, drawn) {
    const place = this.boxes.map(b => [b.id, Math.hypot(b.x - sx, b.y - sy)]).sort((a, b) => a[1] - b[1])[0];
    if (place && place[1] < 28) return place[0];
    let best = null, near = 20;
    for (const [id, line] of Object.entries(this.lines)) {
      if (drawn[id] === undefined) continue;
      let prev = null;
      for (const p of line.pts) {
        const q = this.toScreen(p);
        if (prev) {
          const dx = q[0] - prev[0], dy = q[1] - prev[1];
          const t = Math.max(0, Math.min(1, ((sx - prev[0]) * dx + (sy - prev[1]) * dy) / (dx * dx + dy * dy || 1)));
          const d = Math.hypot(sx - prev[0] - t * dx, sy - prev[1] - t * dy);
          if (d < near) { near = d; best = id; }
        }
        prev = q;
      }
    }
    return best;
  }
}
