// Small helpers for building the page.

/** An element with a class and some text. */
export const el = (tag, className = '', text = '') => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== '') node.textContent = text;
  return node;
};

/** Sets text only when it changes. */
export const fill = (node, text) => { if (node.textContent !== text) node.textContent = text; };

export function link(text, href) {
  const a = el('a', '', text);
  a.href = href;
  if (/^https?:/.test(href)) { a.target = '_blank'; a.rel = 'noopener'; }
  return a;
}

/** The paragraphs, facts and links of a card or panel. */
export function prose({ text = [], facts, links }) {
  const out = [].concat(text).map(t => el('p', '', t));
  if (facts) {
    const dl = el('dl', 'facts');
    for (const [term, value] of facts) dl.append(el('dt', '', term), el('dd', '', value));
    out.push(dl);
  }
  if (links) {
    const p = el('p', 'links');
    p.append(...links.map(([t, href]) => link(t, href)));
    out.push(p);
  }
  return out;
}
