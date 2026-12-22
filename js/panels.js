// The full-width parts between the map steps: the title, the days, and the ones you can play with.

import { el, link, prose, fill } from './dom.js';
import { profile } from './profile.js';
import { trackUse, isOptedOut, setOptedOut, browserSaysNo } from './telemetry.js';

const button = (className, text, onClick) => {
  const b = el('button', className, text);
  b.type = 'button';
  b.addEventListener('click', onClick);
  return b;
};
const clock = minutes => { const m = Math.round(minutes); return `${Math.floor(m / 60) % 24}:${String(m % 60).padStart(2, '0')}`; };
const lasting = minutes => { const m = Math.round(minutes), h = Math.floor(m / 60); return [h && `${h} h`, (m % 60 || !h) && `${m % 60} min`].filter(Boolean).join(' '); };
const panel = (className, { kicker, title }) => {
  const node = el('section', `panel ${className}`), inner = el('div', 'inner');
  if (kicker) inner.append(el('p', 'kicker', kicker));
  if (title) inner.append(el('h2', '', title));
  node.append(inner);
  return [node, inner];
};
let count = 0;

/** A labelled slider. `show` turns its value into words. */
function slider({ label, min, max, step, value, show }, onInput) {
  const id = `slider-${count++}`;
  const row = el('div', 'slider'), name = el('label', '', label), out = el('output'), input = el('input');
  Object.assign(input, { type: 'range', id, min, max, step, value });
  name.htmlFor = id;
  const update = () => { out.textContent = show(+input.value); input.setAttribute('aria-valuetext', out.textContent); };
  input.addEventListener('input', () => { update(); onInput(+input.value); });
  update();
  row.append(name, out, input);
  return row;
}

/** Buttons where one is pressed at a time. */
function choices(names, onPick) {
  const row = el('div', 'choices');
  const buttons = names.map((name, i) => button('choice', name, () => pick(i)));
  const pick = i => { buttons.forEach((b, j) => b.setAttribute('aria-pressed', String(i === j))); onPick(i); };
  row.append(...buttons);
  return [row, pick];
}

export const PANELS = {
  /** The title: the whole ride's hills along the bottom. */
  title({ kicker, title, intro, stats }, { trip }) {
    const node = el('section', 'title'), inner = el('div', 'inner');
    const list = el('dl', 'stats');
    for (const [value, name] of stats) { const d = el('div'); d.append(el('dt', '', name), el('dd', '', value)); list.append(d); }
    inner.append(el('p', 'kicker', kicker), el('h1', '', title), el('p', 'intro', intro), list);
    // Every day end to end, as one skyline
    const days = trip.rides.map(id => trip.lines[id]);
    const km = days.reduce((s, d) => s + d.km, 0);
    const heights = Array.from({ length: 401 }, (_, i) => {
      let at = i / 400 * km;
      const d = days.find(d => at <= d.km || (at -= d.km) < 0) || days[days.length - 1];
      return d.heights[Math.round(Math.min(1, at / d.km) * (d.heights.length - 1))];
    });
    const hills = profile({ heights, km }, { top: Math.max(...heights) * 1.04 });
    hills.node.classList.add('skyline');
    const cue = el('p', 'cue', matchMedia('(pointer: coarse)').matches ? 'Swipe up to ride' : 'Scroll down to ride');
    node.append(inner, cue, hills.node);
    return node;
  },

  /** A day: its name in big letters on its colour. */
  day({ name, date, line, colour }) {
    const node = el('section', `day ${colour}`), inner = el('div', 'inner');
    inner.append(el('p', 'kicker', date), el('h2', '', name), el('p', 'line', line));
    node.append(inner);
    return node;
  },

  /** When you'd reach camp: set off, speed and stops, against sunset. */
  arrival(part, { trip }) {
    const [node, inner] = panel('arrival', part);
    const line = trip.lines[part.ride];
    const now = { leave: part.leave, speed: 18, stops: 120 };
    const big = el('p', 'big'), verdict = el('p', 'verdict'), towns = el('ol', 'times');
    big.setAttribute('aria-live', 'polite');
    const rows = part.towns.map(name => { const li = el('li'), t = el('b'); li.append(t, el('span', '', name)); towns.append(li); return [t, line.towns.find(x => x[0] === name)[1]]; });
    const update = () => {
      const total = line.km / now.speed * 60 + now.stops;
      const end = now.leave + total, spare = part.sunset - end;
      fill(big, clock(end));
      fill(verdict, spare >= 0 ? `${lasting(spare)} before sunset.` : `${lasting(-spare)} after sunset. Bring lights.`);
      node.classList.toggle('late', spare < 0);
      for (const [t, km] of rows) fill(t, clock(now.leave + total * km / line.km));
    };
    const set = key => v => { now[key] = v; update(); };
    const controls = el('div', 'controls');
    controls.append(
      slider({ label: 'Set off at', min: part.leave - 120, max: part.leave + 150, step: 15, value: now.leave, show: clock }, set('leave')),
      slider({ label: 'Riding speed', min: 12, max: 28, step: 1, value: now.speed, show: v => `${v} km/h` }, set('speed')),
      slider({ label: 'Stops', min: 0, max: 240, step: 15, value: now.stops, show: lasting }, set('stops')),
    );
    controls.addEventListener('input', () => trackUse('arrival'));
    const result = el('div', 'result');
    result.append(el('p', 'kicker', part.where), big, verdict);
    inner.append(...prose(part), controls, result, towns);
    update();
    return node;
  },

  /** Every ride's hills, with a finger-sized slider to run along them. */
  hills(part, { trip }) {
    const [node, inner] = panel('hills', part);
    const box = el('div', 'hill-box'), read = el('p', 'read'), note = el('p', 'muted');
    const input = el('input');
    Object.assign(input, { type: 'range', min: 0, max: 1000, step: 1, value: 0 });
    let line, shape;
    const update = () => {
      const f = input.value / 1000, km = f * line.km;
      shape.set(f);
      const near = line.towns.reduce((a, b) => Math.abs(b[1] - km) < Math.abs(a[1] - km) ? b : a);
      const text = `Km ${Math.round(km)}: ${Math.round(shape.heightAt(f))} m up, ${Math.abs(near[1] - km) < 1.5 ? 'at' : 'near'} ${near[0]}`;
      fill(read, text);
      input.setAttribute('aria-valuetext', text);
    };
    const [row, pick] = choices(part.lines.map(id => trip.lines[id].short), i => {
      const id = part.lines[i];
      line = trip.lines[id];
      shape = profile(line, { colour: id === 'race' ? 'stage' : 'bike', mark: id === 'race' ? trip.watchKm : null });
      box.replaceChildren(shape.node, input);
      input.setAttribute('aria-label', `Along ${line.name}`);
      input.value = line.heights.indexOf(Math.max(...line.heights)) / (line.heights.length - 1) * 1000;
      fill(note, `${line.lengthNote || `${Math.round(line.km)} km`}, ${line.climbNote || `about ${(Math.round(line.up / 50) * 50 || line.up).toLocaleString('en-GB')} m of climbing`}.`);
      update();
    });
    input.addEventListener('input', () => { update(); trackUse('hills'); });
    row.addEventListener('click', () => trackUse('hills'));
    inner.append(...prose(part), row, box, read, note);
    pick(0);
    return node;
  },

  /** Ways home: pick one to see what's good and what's not. */
  home(part) {
    const [node, inner] = panel('home', part);
    const out = el('div', 'option');
    out.setAttribute('aria-live', 'polite');
    const [row, pick] = choices(part.options.map(o => o.name), i => {
      const o = part.options[i];
      const good = el('p'), bad = el('p');
      good.append(el('b', 'tag good', 'For'), ` ${o.good}`);
      bad.append(el('b', 'tag bad', 'Against'), ` ${o.bad}`);
      out.replaceChildren(el('p', 'lead', o.text), good, bad);
    });
    row.addEventListener('click', () => trackUse('home'));
    inner.append(...prose(part), row, out);
    pick(0);
    return node;
  },

  /** The two trips side by side. */
  compare(part, { trip }) {
    const [node, inner] = panel('compare', part);
    const table = el('table'), head = el('tr');
    head.append(el('td'));
    for (const s of [2, 3]) { const th = el('th', s === trip.stage ? 'this' : '', `Stage ${s}`); th.scope = 'col'; head.append(th); }
    table.append(head);
    for (const [name, a, b] of part.rows) {
      const tr = el('tr'), th = el('th', '', name);
      th.scope = 'row';
      tr.append(th, el('td', '', a), el('td', '', b));
      table.append(tr);
    }
    const other = trip.stage === 2 ? 3 : 2;
    const go = link(`Read the Stage ${other} story`, `?stage=${other}`);
    go.className = 'btn btn-block as-link';
    inner.append(...prose(part), table, go);
    return node;
  },

  /** The whole plan on one screen, to share. */
  plan(part, { trip, explore }) {
    const [node, inner] = panel('plan', part);
    const list = el('ol', 'days');
    for (const { day, text, step } of part.days) {
      const li = el('li'), h = el('h3');
      h.append(link(day, `#${step}`));
      li.append(h, el('p', '', text));
      list.append(li);
    }
    const url = `${location.origin}${location.pathname}?stage=${trip.stage}`;
    const share = button('btn btn-primary btn-block', 'Share this plan', async () => {
      trackUse('share');
      try {
        if (navigator.share) await navigator.share({ title: document.title, text: part.share, url });
        else { await navigator.clipboard.writeText(url); share.textContent = 'Link copied'; }
      } catch (e) {
        if (e.name !== 'AbortError') share.textContent = url;
      }
    });
    const buttons = el('div', 'buttons');
    buttons.append(share, button('btn btn-block', 'Explore the map', explore));
    inner.append(...prose(part), list, buttons);
    return node;
  },

  /** Where the facts and the map come from, and what's counted. */
  credits(part) {
    const node = el('footer', 'credits'), inner = el('div', 'inner');
    const box = el('input'), label = el('label', 'count-me');
    box.type = 'checkbox';
    box.checked = !browserSaysNo() && !isOptedOut();
    box.disabled = browserSaysNo();
    box.addEventListener('change', () => setOptedOut(!box.checked));
    label.append(box, el('span', '', 'Count my visits'));
    inner.append(...prose(part), el('h2', '', 'Privacy'),
      el('p', '', 'This site counts visits: which stage you open, how far you read, which parts you try, whether you\'re on a phone, tablet or computer, and the country you\'re in. It doesn\'t know who you are. A random number kept in this browser tells a returning visitor from a new one. There are no cookies, your IP address isn\'t stored, and counts are deleted after 13 months.'),
      label);
    if (browserSaysNo()) inner.append(el('p', '', 'Your browser asks sites not to track you, so your visits aren\'t counted.'));
    node.append(inner);
    return node;
  },
};
