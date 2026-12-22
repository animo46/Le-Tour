// The shape of a ride: its heights as a filled outline, coloured in as far as you've got.

const NS = 'http://www.w3.org/2000/svg';
const svg = (tag, attrs, parent) => {
  const node = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  parent?.append(node);
  return node;
};
let count = 0;

/** `line` is one of a trip's lines. Every profile uses the same scale up the side, so a flat day looks flat. */
export function profile(line, { colour = 'bike', mark = null, top = 520 } = {}) {
  const { heights, km } = line;
  const n = heights.length - 1;
  const y = h => 100 - 4 - h / top * 92;
  const edge = heights.map((h, i) => `${(i / n * 1000).toFixed(1)} ${y(h).toFixed(1)}`).join('L');
  const id = `clip-${count++}`;
  const node = document.createElement('div');
  node.className = `profile ${colour}`;
  const s = svg('svg', { viewBox: '0 0 1000 100', preserveAspectRatio: 'none', 'aria-hidden': 'true' }, node);
  const clip = svg('rect', { x: 0, y: 0, width: 0, height: 100 }, svg('clipPath', { id }, s));
  svg('path', { class: 'hill', d: `M0 100L${edge}L1000 100Z` }, s);
  svg('path', { class: 'hill done', d: `M0 100L${edge}L1000 100Z`, 'clip-path': `url(#${id})` }, s);
  svg('path', { class: 'ridge', d: `M${edge}`, 'vector-effect': 'non-scaling-stroke' }, s);
  if (mark !== null) {
    const flag = document.createElement('span');
    flag.className = 'profile-mark';
    flag.textContent = 'Us';
    flag.style.left = `${mark / km * 100}%`;
    node.append(flag);
  }
  const dot = document.createElement('span');
  dot.className = 'profile-dot';
  node.append(dot);
  const heightAt = f => { const i = Math.min(n - 1, Math.floor(f * n)); return heights[i] + (heights[i + 1] - heights[i]) * (f * n - i); };
  return {
    node,
    heightAt,
    /** Colours the profile in as far as `f`, from 0 to 1. */
    set(f) {
      clip.setAttribute('width', f * 1000);
      dot.style.left = `${f * 100}%`;
      dot.style.top = `${y(heightAt(f))}%`;
    },
  };
}
