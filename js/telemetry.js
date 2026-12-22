// Visit counts, sent to the same Cloudflare Worker as Triv-ia's (telemetry/ingest in the quiz repo) and kept in
// their own table. No cookies. A random id in localStorage tells a returning browser from a new one; it isn't
// linked to anything about the person. Nothing is sent when the browser asks not to be tracked (Global Privacy
// Control or Do Not Track), when the reader has unticked the box at the end of the story, or anywhere but the live site.
//
// Events: 'visit' (a stage opened), 'reach' (a part of the story read) and 'use' (something played with). Each
// 'reach' and 'use' is sent once per page load.

const ENDPOINT = 'https://kg-ingest.andymoss461.workers.dev/tour';
const LIVE = 'tour.triv-ia.app';
const UID_KEY = 'tour:uid';
const SID_KEY = 'tour:sid';
const OPT_OUT_KEY = 'tour:no-stats';
const DWELL = 1000; // ms in a part before it counts as reached, so that jumping past doesn't

const newId = () => (crypto.randomUUID ? crypto.randomUUID() : String(Math.random()).slice(2) + Date.now());
// Storage can be blocked, and even reading `localStorage` can throw: then there's no id, and nothing is sent
const idIn = (storage, key) => {
  try {
    let id = storage().getItem(key);
    if (!id) { id = newId(); storage().setItem(key, id); }
    return id;
  } catch { return null; }
};

export function isOptedOut() {
  try { return localStorage.getItem(OPT_OUT_KEY) === '1'; } catch { return true; }
}

export function setOptedOut(out) {
  try {
    if (out) { localStorage.setItem(OPT_OUT_KEY, '1'); localStorage.removeItem(UID_KEY); }
    else localStorage.removeItem(OPT_OUT_KEY);
  } catch { /* ignore */ }
}

/** True if the browser's own privacy setting says not to track. */
export const browserSaysNo = () => navigator.globalPrivacyControl === true || navigator.doNotTrack === '1';

function device() {
  if (!matchMedia('(pointer: coarse)').matches) return 'desktop';
  return Math.min(screen.width, screen.height) < 600 ? 'phone' : 'tablet';
}

let stage = null;
function send(type, name) {
  if (location.hostname !== LIVE || browserSaysNo() || isOptedOut()) return;
  const uid = idIn(() => localStorage, UID_KEY);
  if (!uid) return;
  const body = JSON.stringify({ v: 1, type, name, stage, uid, sid: idIn(() => sessionStorage, SID_KEY), device: device() });
  try {
    // text/plain needs no CORS preflight; the Worker parses it as JSON
    const blob = new Blob([body], { type: 'text/plain' });
    if (navigator.sendBeacon && navigator.sendBeacon(ENDPOINT, blob)) return;
    fetch(ENDPOINT, { method: 'POST', body: blob, mode: 'no-cors', keepalive: true, credentials: 'omit' }).catch(() => {});
  } catch { /* never get in the way of the story */ }
}

const sent = new Set();
const once = (type, name) => {
  if (sent.has(`${type} ${name}`)) return;
  sent.add(`${type} ${name}`);
  send(type, name);
};

/** The page was opened on a stage. Call first, once per page load. */
export function trackVisit(which) {
  stage = which;
  send('visit');
}

/** Something was played with: map, arrival, hills, home or share. */
export const trackUse = name => once('use', name);

/** Watches how far the story is read. `chapters` is [[name, first element], ...] in page order. */
export function watchChapters(chapters) {
  let now = null, timer = 0;
  const check = () => {
    const end = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
    const line = innerHeight * (end ? 1 : 0.7);
    const name = chapters.findLast(([, node]) => node.getBoundingClientRect().top < line)?.[0] ?? null;
    if (name === now) return;
    now = name;
    clearTimeout(timer);
    if (name) timer = setTimeout(() => once('reach', name), DWELL);
  };
  addEventListener('scroll', check, { passive: true });
  check();
}
