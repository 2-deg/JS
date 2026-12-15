// Safe zero-innerHTML DOM builder.
// Every text value passes through document.createTextNode(), preventing DOM XSS by construction.

const SVG_NS = 'http://www.w3.org/2000/svg';

export type DomChild = Node | string | number | null | undefined | false;

export type AttrMap = Record<string, string | number | boolean | ((ev: Event) => void) | undefined | null>;

function applyAttributes(el: Element, attrs: AttrMap): void {
  for (const [key, value] of Object.entries(attrs)) {
    if (value === undefined || value === null || value === false) continue;

    if (key.startsWith('on') && typeof value === 'function') {
      const eventName = key.slice(2).toLowerCase();
      el.addEventListener(eventName, value as EventListener);
      continue;
    }

    if (key === 'className' && typeof value === 'string') {
      el.setAttribute('class', value);
      continue;
    }

    if (key === 'dataset' && typeof value === 'object') {
      continue;
    }

    if (value === true) {
      el.setAttribute(key, '');
      continue;
    }

    el.setAttribute(key, String(value));
  }
}

function appendChildren(parent: Node, children: DomChild[]): void {
  for (const child of children) {
    if (child === null || child === undefined || child === false) continue;
    if (child instanceof Node) {
      parent.appendChild(child);
    } else {
      parent.appendChild(document.createTextNode(String(child)));
    }
  }
}

export function h<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  attrs?: AttrMap | null,
  ...children: DomChild[]
): HTMLElementTagNameMap[K] {
  const el = document.createElement(tag);
  if (attrs) applyAttributes(el, attrs);
  appendChildren(el, children);
  return el;
}

export function svgEl<K extends keyof SVGElementTagNameMap>(
  tag: K,
  attrs?: AttrMap | null,
  ...children: DomChild[]
): SVGElementTagNameMap[K] {
  const el = document.createElementNS(SVG_NS, tag);
  if (attrs) applyAttributes(el, attrs);
  appendChildren(el, children);
  return el;
}

export function clear(node: Element): void {
  node.replaceChildren();
}

export function fragment(...children: DomChild[]): DocumentFragment {
  const frag = document.createDocumentFragment();
  appendChildren(frag, children);
  return frag;
}
