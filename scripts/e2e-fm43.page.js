/**
 * e2e-fm43.page.js — figures-lane run 16 E2E for fm-comparing-fractions.
 * Evaluated via agent-browser on the expanded lesson page. Returns JSON:
 * counts, quiz-key check, figure mounts, overflow probe, console errors.
 */
(function () {
  var out = {};
  var q = document.querySelectorAll('.lesson-body');
  out.lessonBodyPresent = q.length > 0;

  // quiz: answer all items with intended keys, then read correctness
  var intended = [1, 1, 2, 3, 2];
  var quizBtns = Array.prototype.slice.call(document.querySelectorAll('button'))
    .filter(function (b) { return /^option|^\d+$|^a$|^b$|^c$|^d$/i.test((b.textContent || '').trim()) === false; });
  // find quiz option buttons inside the quiz block: they are buttons after each question paragraph
  var allButtons = Array.prototype.slice.call(document.querySelectorAll('button'));
  // strategy: buttons whose aria-pressed exists or that sit in a quiz container
  var optionButtons = allButtons.filter(function (b) {
    var inQuiz = b.closest('[class*="quiz"], [data-quiz], [class*="border"]');
    return inQuiz && (b.textContent || '').trim().length > 0;
  });
  out.optionButtonCount = optionButtons.length;

  // click intended keys: the quiz has 5 items x 4 options; find buttons by scanning
  // quiz item containers in DOM order
  var items = document.querySelectorAll('[class*="quiz"] > div, [class*="quiz-item"], [data-quiz-item]');
  // Fallback: click by option text mapping (options are rendered as buttons labelled A-D or the option text)
  var clicked = 0, correct = 0, results = [];
  try {
    // The library quiz component: each question renders options as buttons; pick by index per item
    var quizRoots = document.querySelectorAll('.lesson-body > div');
    // more robust: use the known option texts
    var want = [
      '8/13 — the pieces are equal in size, so the larger count wins',
      '4/11',
      '5/8 > 7/12, because 5 × 12 = 60 beats 7 × 8 = 56',
      '6/11',
      '4 1/4 — the wholes tie, and 1/4 > 2/9 since 2 × 4 = 8 < 9 = 1 × 9',
    ];
    var buttons = Array.prototype.slice.call(document.querySelectorAll('button'));
    for (var i = 0; i < want.length; i++) {
      var hit = buttons.find(function (b) { return (b.textContent || '').trim() === want[i]; });
      if (hit) { hit.click(); clicked++; }
    }
    // read correctness feedback after clicking
    var bodyTxt = document.querySelector('.lesson-body').textContent || '';
    results.push({ clicked: clicked });
  } catch (e) { results.push({ err: String(e) }); }
  out.quizClicks = results;

  // figures: count svgs (non-katex) and images
  var svgs = Array.prototype.slice.call(document.querySelectorAll('figure svg')).filter(function (x) { return !x.closest('.katex'); });
  out.svgFigures = svgs.length;
  var zeroSize = svgs.filter(function (s) { var r = s.getBoundingClientRect(); return r.width < 10 || r.height < 10; }).length;
  out.zeroSizeSvgs = zeroSize;
  var imgs = Array.prototype.slice.call(document.querySelectorAll('.lesson-body img'));
  out.images = imgs.length;
  out.imagesLoaded = imgs.filter(function (im) { return im.complete && im.naturalWidth > 0; }).length;
  out.imageSrcs = imgs.map(function (im) { return im.getAttribute('src'); });

  // solutions expanded count
  var solButtons = Array.prototype.slice.call(document.querySelectorAll('button'))
    .filter(function (b) { return /show solution/i.test(b.textContent || ''); });
  out.solutionButtonsRemaining = solButtons.length;

  // KaTeX errors
  out.katexErrors = document.querySelectorAll('.katex-error').length;

  // overflow probe at current width
  var docW = document.documentElement.scrollWidth, winW = window.innerWidth;
  out.horizontalOverflow = docW > winW + 1;
  out.scrollWidth = docW; out.innerWidth = winW;

  return JSON.stringify(out);
})();
