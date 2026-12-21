// The trip map: southern England and Wales with the Stage 3 route, the bike route, the train and three places.
// Tap a place or a line to read about it in the sheet (the plan shows when the page opens). The map pans with one finger or the
// mouse, zooms with two fingers, the mouse wheel or the + − buttons. A link to #campsite (or any id in
// js/trips/, or #plan) opens with that part shown. ?stage=2 shows the Stage 2 trip instead of Stage 3.

import { MAP } from './map-data.js';
import { TRIP as STAGE_2 } from './trips/stage-2.js';
import { TRIP as STAGE_3 } from './trips/stage-3.js';

// Two versions of the trip, one for each stage: ?stage=2 picks Stage 2, anything else Stage 3
const TRIPS = [STAGE_2, STAGE_3];
const TRIP = TRIPS.find(t => String(t.stage) === new URLSearchParams(location.search).get('stage')) || STAGE_3;
const { plan: PLAN, routes: ROUTES, places: PLACES } = TRIP;

const $ = id => document.getElementById(id);
const SVG = 'http://www.w3.org/2000/svg';
const svgEl = (tag, attrs = {}, parent) => {
  const node = document.createElementNS(SVG, tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  if (parent) parent.append(node);
  return node;
};
const el = (tag, className, text) => Object.assign(document.createElement(tag), { className: className || '', textContent: text ?? '' });

/* ---------- Projection (the same as the Triv-ia UK map) ---------- */

const RAD = Math.PI / 180;
function project([lat, lon]) {
  const { centre: [lon0, lat0], scale, minX, minY } = MAP.projection;
  const l = (lon - lon0) * RAD, p = lat * RAD;
  const s0 = Math.sin(lat0 * RAD), c0 = Math.cos(lat0 * RAD);
  const k = Math.sqrt(2 / (1 + s0 * Math.sin(p) + c0 * Math.cos(p) * Math.cos(l)));
  const x = k * Math.cos(p) * Math.sin(l);
  const y = -k * (c0 * Math.sin(p) - s0 * Math.cos(p) * Math.cos(l));
  return [(x - minX) * scale, (y - minY) * scale];
}
const pathOf = pts => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(2)} ${y.toFixed(2)}`).join('');
const boxOf = pts => pts.reduce((b, [x, y]) => ({
  x0: Math.min(b.x0, x), y0: Math.min(b.y0, y), x1: Math.max(b.x1, x), y1: Math.max(b.y1, y),
}), { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity });

/* ---------- Drawing ---------- */

const svg = $('map');
const wrap = $('map-wrap');
// Everything sized in screen pixels is redrawn on zoom: [element, attribute, pixels] or a function
const sized = [];
const px = (node, attr, n) => { sized.push([node, attr, n]); return node; };

const land = svgEl('g', {}, svg);
svgEl('path', { class: 'land-other', d: MAP.other }, land);
const countyD = Object.values(MAP.areas).join('');
// The coast: a thick line under the counties, whose inner half the counties then cover
px(svgEl('path', { class: 'coast', d: countyD }, land), 'stroke-width', 3);
const countyGroup = svgEl('g', {}, land);
for (const d of Object.values(MAP.areas)) px(svgEl('path', { class: 'county', d }, countyGroup), 'stroke-width', 1);

const routeLayer = svgEl('g', {}, svg);
const markerLayer = svgEl('g', {}, svg);
const items = new Map(); // id → { data, node, box }

const LINES = {
  stage: [['stage-casing', 9], ['stage-line', 5]],
  bike: [['bike-glow', 14], ['bike-line', 4.5, [0, 9]]],
  train: [['train-casing', 6], ['train-line', 2.5, [7, 7]]],
};

// Draw the stage first, then the train and the bike on top
for (const route of [...ROUTES].sort((a, b) => ['stage', 'train', 'bike'].indexOf(a.kind) - ['stage', 'train', 'bike'].indexOf(b.kind))) {
  const pts = route.points.map(project);
  const spurs = (route.spurs || []).map(spur => spur.map(project));
  const d = pathOf(pts) + spurs.map(pathOf).join('');
  const g = svgEl('g', { class: `route-group ${route.kind}` }, routeLayer);
  for (const [cls, width, dash] of LINES[route.kind]) {
    const line = px(svgEl('path', { class: `route ${cls}`, d }, g), 'stroke-width', width);
    if (dash) sized.push([line, 'stroke-dasharray', dash]);
  }
  // Labelled dots at the ends that aren't already places
  (route.ends || []).forEach((label, i) => {
    if (!label) return;
    const [x, y] = i ? pts[pts.length - 1] : pts[0];
    const dot = svgEl('g', { class: 'end' }, g);
    svgEl('circle', { class: 'end-dot', r: 5, 'stroke-width': 2.5 }, dot);
    const below = i === 1;
    svgEl('text', { class: 'end-label', x: below ? 0 : 9, y: below ? 18 : 0, 'text-anchor': below ? 'middle' : 'start', 'dominant-baseline': 'central', 'font-size': 13, 'stroke-width': 3.5 }, dot)
      .textContent = label;
    sized.push([dot, 'transform', k => `translate(${x} ${y}) scale(${k})`]);
  });
  const hit = px(svgEl('path', { class: 'route-hit', d, role: 'button', tabindex: 0, 'aria-label': route.name }, g), 'stroke-width', 26);
  hit.addEventListener('click', () => tapped(route.id));
  hit.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(route.id); } });
  items.set(route.id, { data: route, node: g, box: boxOf(pts.concat(...spurs)) });
}

const crowded = []; // { node, near: [dx, dy] in map units to the place it would cover }
for (const place of PLACES) {
  const [x, y] = project(place.at);
  const g = svgEl('g', { class: `marker ${place.kind}`, role: 'button', tabindex: 0, 'aria-label': place.name }, markerLayer);
  svgEl('rect', { class: 'ring', x: -17, y: -17, width: 34, height: 34, 'stroke-width': 4 }, g);
  svgEl('rect', { class: 'box', x: -12, y: -12, width: 24, height: 24, 'stroke-width': 3 }, g);
  svgEl('text', { class: 'symbol', 'font-size': place.symbol === '△' ? 13 : 14, y: place.symbol === '△' ? -1 : 0 }, g).textContent = place.symbol;
  const side = place.labelSide || 'below';
  const pos = { right: [18, 0, 'start'], left: [-18, 0, 'end'], below: [0, 26, 'middle'], above: [0, -26, 'middle'] }[side];
  svgEl('text', { class: 'marker-label', x: pos[0], y: pos[1], 'text-anchor': pos[2], 'dominant-baseline': 'central', 'font-size': 14, 'stroke-width': 4 }, g)
    .textContent = place.label || place.name;
  sized.push([g, 'transform', k => `translate(${x} ${y}) scale(${k})`]);
  g.addEventListener('click', () => tapped(place.id));
  g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(place.id); } });
  if (place.near) {
    const [nx, ny] = project(PLACES.find(p => p.id === place.near).at);
    g.dataset.id = place.id;
    crowded.push({ node: g, near: [x - nx, y - ny] });
  }
  const r = 0.6; // a little room round a place when zooming to it
  items.set(place.id, { data: place, node: g, box: { x0: x - r * 20, y0: y - r * 20, x1: x + r * 20, y1: y + r * 20 } });
}

/* ---------- The view: a viewBox, centre and width in map units ---------- */

const ALL = (() => {
  // Everything, less any line the trip leaves out of the first view (Stage 2's long train from London)
  const skip = new Set(TRIP.fitWithout || []);
  const b = boxOf([...items].filter(([id]) => !skip.has(id)).flatMap(([, { box }]) => [[box.x0, box.y0], [box.x1, box.y1]]));
  const m = (b.x1 - b.x0) * 0.07; // room for the labels at the ends: more on the right, for "Paddington"
  return { x0: b.x0 - m, y0: b.y0 - m, x1: b.x1 + m * 3.4, y1: b.y1 + m };
})();
const view = { cx: 0, cy: 0, w: 400 };
const MIN_W = 12, MAX_W = 900;
let size = { w: 1, h: 1 };

function render() {
  const h = view.w * size.h / size.w;
  svg.setAttribute('viewBox', `${view.cx - view.w / 2} ${view.cy - h / 2} ${view.w} ${h}`);
  const k = view.w / size.w; // map units per screen pixel
  for (const [node, attr, n] of sized) {
    const value = typeof n === 'function' ? n(k) : Array.isArray(n) ? n.map(v => v * k).join(' ') : n * k;
    node.setAttribute(attr, value);
  }
  // Zoomed out, a place marked `near` another would sit on top of it: show it once there's room for both
  for (const { node, near } of crowded) node.style.display = Math.hypot(near[0], near[1]) / k < 40 && selected !== node.dataset.id ? 'none' : '';
}

/** The part of the map not under the sheet, in pixels. */
function openArea() {
  const sheet = $('sheet');
  const area = { left: 0, top: 0, right: size.w, bottom: size.h };
  if (!sheet.hidden) {
    const s = sheet.getBoundingClientRect(), m = wrap.getBoundingClientRect();
    if (s.left > m.left + 10) area.right = Math.max(size.w * 0.3, s.left - m.left);
    else area.bottom = Math.max(size.h * 0.3, s.top - m.top);
  }
  return area;
}

/** Shows a box of the map in the part of the screen the sheet doesn't cover. */
function fit(box, { pad = 36, minW = 60 } = {}) {
  const a = openArea();
  const aw = a.right - a.left - pad * 2, ah = a.bottom - a.top - pad * 2;
  const k = Math.max((box.x1 - box.x0) / aw, (box.y1 - box.y0) / ah, minW / size.w);
  view.w = Math.min(MAX_W, Math.max(MIN_W, k * size.w));
  const kk = view.w / size.w;
  // Centre the box in the open area
  const offX = ((a.left + a.right) / 2 - size.w / 2) * kk, offY = ((a.top + a.bottom) / 2 - size.h / 2) * kk;
  view.cx = (box.x0 + box.x1) / 2 - offX;
  view.cy = (box.y0 + box.y1) / 2 - offY;
  render();
}

function measure() {
  const r = svg.getBoundingClientRect();
  size = { w: Math.max(1, r.width), h: Math.max(1, r.height) };
}

function zoomAt(factor, sx = size.w / 2, sy = size.h / 2) {
  const k = view.w / size.w;
  const mx = view.cx + (sx - size.w / 2) * k, my = view.cy + (sy - size.h / 2) * k;
  const w = Math.min(MAX_W, Math.max(MIN_W, view.w / factor));
  const k2 = w / size.w;
  view.w = w;
  view.cx = mx - (sx - size.w / 2) * k2;
  view.cy = my - (sy - size.h / 2) * k2;
  render();
}

$('zoom-in').addEventListener('click', () => zoomAt(1.6));
$('zoom-out').addEventListener('click', () => zoomAt(1 / 1.6));
$('zoom-fit').addEventListener('click', () => fit(ALL));

svg.addEventListener('wheel', e => {
  e.preventDefault();
  const r = svg.getBoundingClientRect();
  zoomAt(Math.exp(-e.deltaY * (e.deltaMode ? 0.05 : 0.0025)), e.clientX - r.left, e.clientY - r.top);
}, { passive: false });

// Pan with one pointer, pinch with two. A press that hardly moves is left as a tap.
const pointers = new Map();
let gesture = null;
let moved = false;
svg.addEventListener('pointerdown', e => {
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (pointers.size === 1) moved = false;
  gesture = startGesture();
});
window.addEventListener('pointermove', e => {
  if (!pointers.has(e.pointerId)) return;
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  const now = startGesture();
  if (!gesture || !now) return;
  if (!moved && Math.hypot(now.x - gesture.x, now.y - gesture.y) < 6 && Math.abs(now.d - gesture.d) < 6) return;
  moved = true;
  svg.classList.add('dragging');
  const r = svg.getBoundingClientRect();
  if (now.d && gesture.d) zoomAt(now.d / gesture.d, now.x - r.left, now.y - r.top);
  const k = view.w / size.w;
  view.cx -= (now.x - gesture.x) * k;
  view.cy -= (now.y - gesture.y) * k;
  render();
  gesture = now;
});
const lift = e => {
  if (!pointers.delete(e.pointerId)) return;
  gesture = startGesture();
  if (!pointers.size) svg.classList.remove('dragging');
};
window.addEventListener('pointerup', lift);
window.addEventListener('pointercancel', lift);

function startGesture() {
  const ps = [...pointers.values()];
  if (!ps.length) return null;
  if (ps.length === 1) return { x: ps[0].x, y: ps[0].y, d: 0 };
  const [a, b] = ps;
  return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, d: Math.hypot(a.x - b.x, a.y - b.y) };
}


/* ---------- The sheet ---------- */

const COLOURS = { stage: 'var(--stage)', bike: 'var(--bike)', train: 'var(--train)', start: 'var(--start)', camp: 'var(--camp)', finish: 'var(--finish)' };
let selected = null;

function tapped(id) {
  if (moved) return;
  select(id);
}

function fillSheet({ kicker, name, facts, body, links, days, colour }) {
  $('sheet-kicker').textContent = kicker || '';
  $('sheet-title').textContent = name;
  $('sheet').style.setProperty('--sheet-colour', colour);
  const out = $('sheet-body');
  out.replaceChildren();
  if (facts?.length) {
    const dl = el('dl', 'facts');
    for (const [term, value] of facts) dl.append(el('dt', '', term), el('dd', '', value));
    out.append(dl);
  }
  for (const p of body || []) out.append(el('p', '', p));
  if (days?.length) {
    const ul = el('ul', 'days');
    for (const { day, text, options } of days) {
      const li = el('li');
      li.append(el('h3', '', day), el('p', '', text));
      if (options?.length) {
        const ol = el('ul', 'options');
        for (const option of options) ol.append(el('li', '', option));
        li.append(ol);
      }
      ul.append(li);
    }
    out.append(ul);
  }
  if (links?.length) {
    const p = el('p', 'links');
    for (const [text, href] of links) {
      const a = el('a', '', text);
      a.href = href;
      a.target = '_blank';
      a.rel = 'noopener';
      p.append(a);
    }
    out.append(p);
  }
  $('sheet').hidden = false;
  document.body.classList.add('sheet-open');
  document.querySelector('.sheet-inner').scrollTo(0, 0);
}

function mark(id) {
  selected = id;
  for (const [key, { node }] of items) {
    node.classList.toggle(node.classList.contains('marker') ? 'selected' : 'selected-route', key === id);
  }
  $('plan-btn').setAttribute('aria-pressed', String(id === 'plan'));
  history.replaceState(null, '', id ? `#${id}` : location.pathname + location.search);
}

function select(id) {
  if (id === 'plan') return showPlan();
  const item = items.get(id);
  if (!item) return;
  const { data } = item;
  fillSheet({ ...data, colour: COLOURS[data.kind] });
  mark(id);
  $('sheet-close').hidden = false;
  render();
}

function showPlan() {
  fillSheet({ ...PLAN, name: PLAN.title, colour: 'var(--yellow)' });
  mark('plan');
  $('sheet-close').hidden = true;
  render();
}

// The plan is the resting view: it has no close button, and closing anything else goes back to it
$('sheet-close').addEventListener('click', showPlan);
$('plan-btn').addEventListener('click', showPlan);
document.addEventListener('keydown', e => { if (e.key === 'Escape') showPlan(); });

/* ---------- The switch between the two trips ---------- */

$('tagline').textContent = TRIP.tagline;
document.title = `Le Tour 2027: Stage ${TRIP.stage}`;
for (const trip of TRIPS) {
  const a = el('a', 'switch-btn', `Stage ${trip.stage}`);
  a.href = `?stage=${trip.stage}`;
  if (trip === TRIP) a.setAttribute('aria-current', 'page');
  $('switch').append(a);
}

/* ---------- Start ---------- */

new ResizeObserver(() => {
  const k = view.w / size.w;
  measure();
  view.w = k * size.w; // keep the scale; the window onto the map grows or shrinks
  render();
}).observe(svg);

measure();
// Open with the plan (or the part named in the link) in the sheet, and the whole trip in view above it
const start = decodeURIComponent(location.hash.slice(1));
if (items.has(start)) select(start); else showPlan();
fit(ALL, { pad: 24 });
