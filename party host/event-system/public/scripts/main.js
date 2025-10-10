// Shared frontend helpers
export function el(tag, props = {}, ...children) {
  const el = document.createElement(tag);
  Object.assign(el, props);
  children.forEach(c => { if (typeof c === 'string') el.appendChild(document.createTextNode(c)); else if (c) el.appendChild(c); });
  return el;
}

export function fetchJSON(url){ return fetch(url).then(r=>r.json()); }