import { svgEl } from '../utils/dom';

function baseSvg(size = 18, ...children: SVGElement[]): SVGSVGElement {
  return svgEl(
    'svg',
    {
      width: size,
      height: size,
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      'stroke-width': 1.9,
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
      'aria-hidden': 'true',
    },
    ...children
  );
}

export function iconSearch(size = 16): SVGSVGElement {
  return baseSvg(
    size,
    svgEl('circle', { cx: 11, cy: 11, r: 7 }),
    svgEl('path', { d: 'm20 20-3.5-3.5' })
  );
}

export function iconSun(size = 18): SVGSVGElement {
  return baseSvg(
    size,
    svgEl('circle', { cx: 12, cy: 12, r: 4 }),
    svgEl('path', { d: 'M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41' })
  );
}

export function iconMoon(size = 18): SVGSVGElement {
  return baseSvg(size, svgEl('path', { d: 'M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z' }));
}

export function iconMenu(size = 18): SVGSVGElement {
  return baseSvg(
    size,
    svgEl('path', { d: 'M4 7h16M4 12h16M4 17h16' })
  );
}

export function iconClose(size = 18): SVGSVGElement {
  return baseSvg(size, svgEl('path', { d: 'M6 6l12 12M18 6 6 18' }));
}

export function iconArrowRight(size = 16): SVGSVGElement {
  return baseSvg(
    size,
    svgEl('path', { d: 'M5 12h14M13 6l6 6-6 6' })
  );
}

export function iconBookmark(filled = false, size = 16): SVGSVGElement {
  return svgEl(
    'svg',
    {
      width: size,
      height: size,
      viewBox: '0 0 24 24',
      fill: filled ? 'currentColor' : 'none',
      stroke: 'currentColor',
      'stroke-width': 1.9,
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
      'aria-hidden': 'true',
    },
    svgEl('path', { d: 'M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z' })
  );
}

export function iconCheck(size = 15): SVGSVGElement {
  return baseSvg(size, svgEl('path', { d: 'm5 12 4 4 10-10' }));
}

export function iconZoom(size = 15): SVGSVGElement {
  return baseSvg(
    size,
    svgEl('circle', { cx: 11, cy: 11, r: 7 }),
    svgEl('path', { d: 'm20 20-3.5-3.5M11 8v6M8 11h6' })
  );
}

export function iconHome(size = 18): SVGSVGElement {
  return baseSvg(
    size,
    svgEl('path', { d: 'M3 10.5 12 3l9 7.5' }),
    svgEl('path', { d: 'M5 9.5V20h14V9.5' })
  );
}

export function iconBook(size = 18): SVGSVGElement {
  return baseSvg(
    size,
    svgEl('path', { d: 'M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z' }),
    svgEl('path', { d: 'M6.5 3v16' })
  );
}

export function iconLayers(size = 18): SVGSVGElement {
  return baseSvg(
    size,
    svgEl('path', { d: 'm12 3 9 4.5-9 4.5-9-4.5Z' }),
    svgEl('path', { d: 'm3 12 9 4.5 9-4.5' }),
    svgEl('path', { d: 'm3 16.5 9 4.5 9-4.5' })
  );
}

export function iconTarget(size = 18): SVGSVGElement {
  return baseSvg(
    size,
    svgEl('circle', { cx: 12, cy: 12, r: 8 }),
    svgEl('circle', { cx: 12, cy: 12, r: 4 }),
    svgEl('circle', { cx: 12, cy: 12, r: 1 })
  );
}

export function iconUser(size = 18): SVGSVGElement {
  return baseSvg(
    size,
    svgEl('circle', { cx: 12, cy: 8, r: 4 }),
    svgEl('path', { d: 'M4 20a8 8 0 0 1 16 0' })
  );
}

export function brandMarkSvg(): SVGSVGElement {
  return svgEl(
    'svg',
    {
      width: 28,
      height: 28,
      viewBox: '0 0 32 32',
      fill: 'none',
      className: 'brand-mark',
      'aria-hidden': 'true',
    },
    svgEl('rect', { width: 32, height: 32, rx: 7, fill: '#18181b' }),
    svgEl('path', { d: 'M8 10h16M16 10v13', stroke: '#f8f6f1', 'stroke-width': 2.5, 'stroke-linecap': 'round' }),
    svgEl('circle', { cx: 22.5, cy: 21, r: 3, fill: '#7c9bff' })
  );
}
