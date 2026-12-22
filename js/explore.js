// The whole map, full screen: drag, pinch or use the buttons, and tap a place or a line to see what it is.

import { TripMap, boxOf } from './map.js';
import { el, prose } from './dom.js';

let view = null;

export function openExplore(trip, goTo) {
  const dialog = document.getElementById('explore');
  dialog.showModal();
  document.documentElement.classList.add('exploring');
  view ||= build(dialog, trip, goTo);
  view.open();
}

function build(dialog, trip, goTo) {
  const canvas = dialog.querySelector('canvas');
  const info = dialog.querySelector('.info');
  const map = new TripMap(canvas, trip, () => view && draw());
  const drawn = Object.fromEntries(Object.entries(trip.lines).filter(([, l]) => !l.hidden).map(([id]) => [id, 1]));
  let cam, selected = null;
  const draw = () => map.draw(cam, { drawn, selected });
  const all = () => map.fit(boxOf(trip.overview.flatMap(id => map.lines[id].pts)), 60);

  function select(id) {
    selected = id;
    const item = trip.places.find(p => p.id === id) || trip.lines[id];
    info.replaceChildren();
    if (!item) info.append(el('p', 'hint', 'Drag and pinch to look around. Tap a place or a line to see what it is.'));
    else {
      info.append(el('h2', '', item.name), ...prose({ text: item.about, facts: item.facts }));
      if (item.step) {
        const b = el('button', 'link-btn', 'Read this part of the story');
        b.type = 'button';
        b.addEventListener('click', () => { dialog.close(); goTo(item.step); });
        info.append(b);
      }
    }
    draw();
  }

  function zoom(by, sx = map.w / 2, sy = map.h / 2) {
    const [x, y] = map.toMap([sx, sy]);
    const k = Math.max(0.015, Math.min(2.2, cam.k / by));
    const r = k / cam.k;
    cam = { ...cam, x: x + (cam.x - x) * r, y: y + (cam.y - y) * r, k };
    draw();
  }

  const fingers = new Map();
  let held = null, moved = false;
  const hold = () => {
    const ps = [...fingers.values()];
    if (!ps.length) return null;
    const [a, b = a] = ps;
    return { x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2, d: Math.hypot(a[0] - b[0], a[1] - b[1]) };
  };
  const at = e => { const r = canvas.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  canvas.addEventListener('pointerdown', e => {
    canvas.setPointerCapture(e.pointerId);
    if (!fingers.size) moved = false;
    fingers.set(e.pointerId, at(e));
    held = hold();
  });
  canvas.addEventListener('pointermove', e => {
    if (!fingers.has(e.pointerId)) return;
    fingers.set(e.pointerId, at(e));
    const now = hold();
    if (!moved && Math.hypot(now.x - held.x, now.y - held.y) < 6 && Math.abs(now.d - held.d) < 6) return;
    moved = true;
    cam = { ...cam, x: cam.x - (now.x - held.x) * cam.k, y: cam.y - (now.y - held.y) * cam.k };
    map.cam = cam;
    if (now.d && held.d) zoom(now.d / held.d, now.x, now.y); else draw();
    held = now;
  });
  const lift = e => {
    if (!fingers.delete(e.pointerId)) return;
    held = hold();
    if (e.type === 'pointerup' && !moved && !fingers.size) select(map.hit(...at(e), drawn));
  };
  canvas.addEventListener('pointerup', lift);
  canvas.addEventListener('pointercancel', lift);
  canvas.addEventListener('wheel', e => { e.preventDefault(); zoom(Math.exp(-e.deltaY * (e.deltaMode ? 0.05 : 0.0025)), ...at(e)); }, { passive: false });
  dialog.querySelector('.zoom-in').addEventListener('click', () => zoom(1.6));
  dialog.querySelector('.zoom-out').addEventListener('click', () => zoom(1 / 1.6));
  dialog.querySelector('.zoom-all').addEventListener('click', () => { cam = all(); draw(); });
  dialog.querySelector('.close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => document.documentElement.classList.remove('exploring'));
  new ResizeObserver(() => { if (dialog.open && cam) { map.resize(); draw(); } }).observe(canvas);

  return { open() { map.resize(); cam = all(); map.cam = cam; select(null); } };
}
