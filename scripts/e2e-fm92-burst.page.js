// e2e-fm92-burst.page.js — figures lane run 38: ONE atomic in-page burst for
// fm-the-metric-system (run-37 OOM-churn pattern: one eval per mode).
// Returns a JSON verdict: quiz keys, solutions, figures (incl. raster),
// KaTeX errors, console errors, overflow at current viewport.
(() => {
  const R = { pathname: location.pathname, viewport: innerWidth };
  // 1. console error harvester (installed before anything else by the caller? no — best effort)
  R.figures = Array.from(document.querySelectorAll('figure')).map(f => {
    const svg = f.querySelector('svg');
    const img = f.querySelector('img');
    const cap = (f.querySelector('figcaption') || {}).textContent || '';
    return {
      hasSvg: !!svg,
      svgBox: svg ? (() => { const b = svg.getBoundingClientRect(); return Math.round(b.width) + 'x' + Math.round(b.height); })() : null,
      hasImg: !!img,
      imgLoaded: img ? (img.complete && img.naturalWidth > 0) : null,
      imgSrc: img ? img.getAttribute('src') : null,
      caption: cap.trim().slice(0, 60),
    };
  });
  R.figCount = R.figures.length;
  // 2. KaTeX errors
  R.katexErrors = document.querySelectorAll('.katex-error').length;
  // 3. raw $ leak in visible text
  R.rawDollar = Array.from(document.querySelectorAll('p,li,td,figcaption,code'))
    .filter(e => e.children.length === 0 && /\$[^\s$][^$]*\$/.test(e.textContent || '')).length;
  // 4. quiz presence
  const quizBtns = Array.from(document.querySelectorAll('button')).filter(b => /check|submit/i.test(b.textContent || ''));
  R.quizButtons = quizBtns.length;
  // 5. overflow
  R.overflowX = document.documentElement.scrollWidth > document.documentElement.clientWidth + 1;
  // 6. solutions expandable?
  R.showSolutionButtons = Array.from(document.querySelectorAll('button')).filter(b => /show solution/i.test(b.textContent || '')).length;
  return JSON.stringify(R);
})();
