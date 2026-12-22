// The page: builds the story for one trip (js/trips/) and moves the map behind it as you scroll.
// Each step in the story says where the map looks, what's drawn on it and what the card says (see README).

import { TripMap, boxOf, pointAt, project } from './map.js';
import { el, fill, prose } from './dom.js';
import { PANELS } from './panels.js';
import { profile } from './profile.js';
import { openExplore } from './explore.js';
import { trackVisit, trackUse, watchChapters } from './telemetry.js';

const $ = id => document.getElementById(id);
const stage = new URLSearchParams(location.search).get('stage') === '2' ? 2 : 3;
const { TRIP } = await (stage === 2 ? import('./trips/stage-2.js') : import('./trips/stage-3.js'));
const { lines } = TRIP;
const calm = matchMedia('(prefers-reduced-motion: reduce)');

/* ---------- Building the page ---------- */

document.title = `Le Tour 2027: Stage ${stage}`;
for (const a of document.querySelectorAll('.switch a')) if (a.dataset.stage === String(stage)) a.setAttribute('aria-current', 'page');

const story = $('story');
const steps = [];
const chapters = []; // where each part begins, to count how far people read
let day = null;
for (const part of TRIP.story) {
  if (part.type) {
    const node = PANELS[part.type](part, { trip: TRIP, explore });
    if (part.id) node.id = part.id;
    story.append(node);
    if (part.type === 'day') { day = part; chapters.push([part.name.toLowerCase(), node]); }
    else if (['home', 'compare', 'plan'].includes(part.type)) chapters.push([part.type, node]);
    else if (part.type === 'credits') chapters.push(['end', node]);
    continue;
  }
  const node = el('section', 'step');
  if (part.id) node.id = part.id;
  const card = el('div', 'card');
  card.style.setProperty('--bar', `var(--${part.colour || day?.colour || 'yellow'})`);
  if (part.kicker) card.append(el('p', 'kicker', part.kicker));
  card.append(el('h2', '', part.title), ...prose(part));
  node.append(card);
  story.append(node);
  steps.push({ ...part, node });
}

/* ---------- The map behind the story ---------- */

const map = new TripMap($('map'), TRIP, () => { dirty = true; });
let dirty = true;

function explore() {
  trackUse('map');
  openExplore(TRIP, id => document.getElementById(id)?.scrollIntoView({ behavior: calm.matches ? 'auto' : 'smooth' }));
}
$('explore-btn').addEventListener('click', explore);

// What's drawn carries on from step to step: { id: [from, to] }
let carried = {};
for (const step of steps) {
  step.draw = Object.fromEntries(Object.entries(step.draw || {}).map(([id, v]) => [id, Array.isArray(v) ? v : [v, v]]));
  if (step.ride) {
    const [id, from, to] = step.ride;
    step.draw[id] = [from / lines[id].km, to / lines[id].km];
  }
  if (step.race) step.draw.race = step.race.map(km => km / lines.race.km);
  step.drawn = { ...Object.fromEntries(Object.entries(carried).filter(([id]) => !step.hide?.includes(id))), ...step.draw };
  carried = Object.fromEntries(Object.entries(step.drawn).map(([id, [, to]]) => [id, [to, to]]));
}

const lerp = (a, b, t) => a + (b - a) * t;
const clamp = t => Math.max(0, Math.min(1, t));
const smooth = t => t * t * (3 - 2 * t);
const LINE = 0.7; // a step starts when its top passes this far down the screen
const MOVE = 0.25; // the last part of each step, when the map moves on to the next

/** How far along its lines a step is, a fraction `f` through it. */
const progress = f => clamp(f / (1 - MOVE / 2));

function cameraOf(step, f) {
  map.inset = step.inset;
  if (step.camera) return step.camera;
  const { look } = step;
  if (look.follow) {
    // Ride with the rider, looking a little ahead, and averaged so that bends don't shake the map
    const [from, to] = step.drawn[look.follow];
    const at = lerp(from, to, progress(f)), line = map.lines[look.follow];
    let x = 0, y = 0;
    for (let i = -4; i <= 4; i++) { const p = pointAt(line, clamp(at + (i + 1) * 0.008)); x += p[0] / 9; y += p[1] / 9; }
    return map.over([x, y], look.km);
  }
  if (look.at) return step.camera = map.over(project(look.at), look.km);
  return step.camera = map.fit(boxOf(look.fit.flatMap(f => typeof f === 'string' ? map.lines[f].pts : [project(f)])), look.pad);
}

const between = (a, b, t) => {
  const k = Math.exp(lerp(Math.log(a.k), Math.log(b.k), t));
  // Move the centre in step with the zoom, so that the place we're going to stays put on the way in
  const u = Math.abs(a.k - b.k) / a.k < 0.02 ? t : (k - a.k) / (b.k - a.k);
  return { x: lerp(a.x, b.x, u), y: lerp(a.y, b.y, u), cx: lerp(a.cx, b.cx, t), cy: lerp(a.cy, b.cy, t), k };
};

/* ---------- The profile under the header ---------- */

const hud = $('hud');
const profiles = {};
function showHud(step, f) {
  const id = step?.ride ? step.ride[0] : step?.race ? 'race' : null;
  hud.classList.toggle('on', !!id);
  if (!id) return;
  const line = lines[id];
  if (!profiles[id]) {
    const p = profiles[id] = profile(line, { colour: id === 'race' ? 'stage' : 'bike', mark: id === 'race' ? TRIP.watchKm : null });
    $('hud-profile').append(p.node);
  }
  for (const [k, p] of Object.entries(profiles)) p.node.hidden = k !== id;
  const at = lerp(...step.drawn[id], progress(f));
  profiles[id].set(at);
  const km = at * line.km;
  const passed = line.towns.filter(t => t[1] <= km + 0.5).pop();
  fill($('hud-name'), line.name);
  fill($('hud-town'), passed ? passed[0] : '');
  fill($('hud-km'), `${Math.round(km)} of ${Math.round(line.km)} km`);
}

/* ---------- Scrolling ---------- */

let tops = [];
let cam = null;
function measure() {
  map.resize();
  const wide = map.w >= 900;
  const head = $('head').offsetHeight;
  for (const s of steps) {
    const card = s.node.firstChild.offsetHeight;
    // The card rests at the bottom of a phone's screen, or on the left of a wide one, and the map keeps clear of it
    s.node.style.setProperty('--card', `${card}px`);
    const top = head + (s.ride || s.race ? hud.offsetHeight : 0);
    s.inset = wide ? { top, right: 0, bottom: 0, left: 460 } : { top, right: 0, bottom: Math.min(card + 14 + map.h - innerHeight, map.h - top - 170), left: 0 };
    s.camera = null;
  }
  tops = steps.map(({ node }) => ({ top: node.offsetTop, height: node.offsetHeight }));
  dirty = true;
}

/** The step the reader is on, and how far through it. */
function where() {
  const line = scrollY + innerHeight * LINE;
  let i = 0;
  while (i < steps.length - 1 && tops[i + 1].top <= line) i++;
  return [i, clamp((line - tops[i].top) / tops[i].height)];
}

let last = -1;
function frame() {
  requestAnimationFrame(frame);
  if (document.hidden) return;
  if (scrollY !== last) { last = scrollY; dirty = true; }
  if (!dirty) return;
  dirty = false;

  const end = document.documentElement.scrollHeight - innerHeight;
  $('progress').style.transform = `scaleX(${end > 0 ? clamp(scrollY / end) : 0})`;

  const [i, frac] = where();
  const f = calm.matches ? 1 - MOVE : frac;
  const step = steps[i], next = steps[i + 1];
  // A panel covers the map: nothing to draw until a step is on the screen
  const onStep = steps.some((s, j) => tops[j].top < scrollY + innerHeight && tops[j].top + tops[j].height > scrollY);
  const inStep = scrollY + innerHeight * LINE < tops[i].top + tops[i].height && scrollY + innerHeight * LINE > tops[i].top;
  // Not until a full-width part above has gone by
  showHud(inStep && tops[i].top < scrollY + innerHeight * (steps[i - 1]?.node.nextSibling === step.node ? 1 : 0.2) ? step : null, f);
  if (!onStep) { cam = null; return; }

  const t = calm.matches || !next ? 0 : smooth(clamp((f - (1 - MOVE)) / MOVE));
  const goal = t ? between(cameraOf(step, f), cameraOf(next, 0), t) : cameraOf(step, f);
  // Catch up smoothly with a wheel or a key that jumps
  if (!cam || calm.matches) cam = goal;
  else {
    cam = { x: lerp(cam.x, goal.x, 0.22), y: lerp(cam.y, goal.y, 0.22), cx: lerp(cam.cx, goal.cx, 0.22), cy: lerp(cam.cy, goal.cy, 0.22), k: Math.exp(lerp(Math.log(cam.k), Math.log(goal.k), 0.22)) };
    if (Math.hypot(cam.x - goal.x, cam.y - goal.y) / cam.k + Math.abs(cam.cy - goal.cy) > 0.5 || Math.abs(cam.k / goal.k - 1) > 0.002) dirty = true; else cam = goal;
  }
  const p = progress(f);
  const drawn = Object.fromEntries(Object.entries(step.drawn).map(([id, [from, to]]) => [id, lerp(from, to, p)]));
  map.draw(cam, {
    drawn,
    rider: step.ride && { line: step.ride[0], at: drawn[step.ride[0]] },
    peloton: step.race && { line: 'race', at: drawn.race },
    label: step.label,
  });
}

let width = 0;
new ResizeObserver(measure).observe(story);
addEventListener('resize', () => { if (innerWidth !== width || innerWidth >= 900) { width = innerWidth; measure(); } });
measure();
frame();

// A link to #plan, #campsite or any other id in the story opens there: the page is built after the browser looked for it
if (location.hash) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
document.documentElement.classList.add('ready');

trackVisit(stage);
watchChapters(chapters);
