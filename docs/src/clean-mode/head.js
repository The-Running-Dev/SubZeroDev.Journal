// Clean mode — inlined into <head> by plugins/clean-mode.cjs.
// The current document's actual referrer is the only activation input.
// SPA navigation keeps this document's mode; a new document evaluates its
// own referrer, without carrying state from earlier visits.
//
// Hide only qualifying documents until React has hydrated, then redact the
// presented text without altering source content or replacing DOM elements.
(function (config) {
  var root = document.documentElement;

  // Remove the obsolete setting even on a direct visit. It never grants access
  // to clean mode and blocked storage must not affect the current decision.
  try { localStorage.removeItem('subzerodev-journal-referrer'); } catch (e) { /* storage blocked */ }

  var referrer;
  try { referrer = new URL(document.referrer); } catch (e) { return; }
  if ((referrer.protocol !== 'https:' && referrer.protocol !== 'http:') ||
      referrer.hostname === location.hostname ||
      config.referrers.indexOf(referrer.hostname) === -1) return;

  root.setAttribute('data-clean', 'pending');

  // Configuration validates lowercase ASCII keys and same-length masks.
  // Match whole words, leave suffix punctuation/possessives untouched and
  // preserve the exact case of each visible letter. No grammar edits.
  var words = Object.keys(config.redactions).sort(function (a, b) { return b.length - a.length; });
  var pattern = new RegExp('(?<![\\p{L}\\p{N}\\p{M}_])(?:' + words.join('|') + ')(?![\\p{L}\\p{N}\\p{M}_])', 'giu');

  function scrub(text) {
    return text.replace(pattern, function (match) {
      var mask = config.redactions[match.toLowerCase()];
      if (!mask) return match;
      return match.split('').map(function (letter, i) {
        return mask[i] === '*' ? '*' : letter;
      }).join('');
    });
  }

  var SKIP = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEXTAREA', 'INPUT', 'PRE', 'CODE', 'KBD', 'SAMP']);
  var BOUNDARY = new Set([
    'HTML', 'HEAD', 'TITLE', 'BODY', 'ARTICLE', 'SECTION', 'MAIN', 'NAV', 'HEADER', 'FOOTER', 'ASIDE',
    'DIV', 'P', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'BLOCKQUOTE', 'UL', 'OL', 'LI', 'DL', 'DT', 'DD',
    'TABLE', 'THEAD', 'TBODY', 'TFOOT', 'TR', 'TD', 'TH', 'CAPTION', 'FIGURE', 'FIGCAPTION',
    'BUTTON', 'SELECT', 'OPTION', 'LABEL', 'SUMMARY', 'DETAILS', 'BR', 'HR'
  ]);
  var ATTRIBUTES = ['title', 'alt', 'aria-label'];
  // If React updates only part of an inline word, read unchanged nodes from
  // their original text, not from our earlier mask. Weak keys do not retain
  // removed DOM nodes; a new node value supersedes its old cached text.
  var originals = new WeakMap();

  function scrubRun(nodes) {
    var values = nodes.map(function (node) {
      var saved = originals.get(node);
      return saved && node.nodeValue === saved.masked ? saved.raw : node.nodeValue;
    });
    var masked = scrub(values.join(''));
    var offset = 0;
    nodes.forEach(function (node, i) {
      var raw = values[i];
      var next = masked.slice(offset, offset + raw.length);
      offset += raw.length;
      if (next === raw) originals.delete(node);
      else originals.set(node, { raw: raw, masked: next });
      if (node.nodeValue !== next) node.nodeValue = next;
    });
  }

  function scrubNode(node) {
    var run = [];
    function flush() {
      if (run.length) scrubRun(run);
      run = [];
    }
    function visit(current) {
      if (current.nodeType === 3) {
        run.push(current);
        return;
      }
      if (current.nodeType !== 1) return;
      var name = current.nodeName;
      if (SKIP.has(name)) {
        flush();
        return;
      }
      var boundary = BOUNDARY.has(name);
      if (boundary) flush();
      ATTRIBUTES.forEach(function (attr) {
        var value = current.getAttribute(attr);
        if (value) {
          var cleaned = scrub(value);
          if (cleaned !== value) current.setAttribute(attr, cleaned);
        }
      });
      for (var child = current.firstChild; child; child = child.nextSibling) visit(child);
      if (boundary) flush();
    }
    visit(node);
    flush();
  }

  function scopeFor(node) {
    var element = node.nodeType === 3 ? node.parentElement : node;
    if (!element || element.nodeType !== 1 || !element.isConnected) return null;
    // Do not redact a mutation anywhere inside a protected subtree.
    for (var parent = element; parent; parent = parent.parentElement) {
      if (SKIP.has(parent.nodeName)) return null;
    }
    // A changed inline node can be one part of a word across siblings.
    while (element.parentElement && !BOUNDARY.has(element.nodeName)) element = element.parentElement;
    return element;
  }

  var observer = null;

  function start() {
    scrubNode(root);
    if (!observer) {
      observer = new MutationObserver(function (records) {
        var scopes = new Set();
        records.forEach(function (record) {
          var scope = scopeFor(record.target);
          if (scope) scopes.add(scope);
        });
        // A parent pass already covers its descendants. No-op writes are
        // avoided, so the observer's own changes settle on the next batch.
        scopes.forEach(function (scope) {
          for (var parent = scope.parentElement; parent; parent = parent.parentElement) {
            if (scopes.has(parent)) return;
          }
          scrubNode(scope);
        });
      });
      observer.observe(root, {
        subtree: true,
        childList: true,
        characterData: true,
        attributes: true,
        attributeFilter: ATTRIBUTES
      });
    }
    root.setAttribute('data-clean', 'on');
  }

  window.__subzerodevCleanMode = { scrub: scrub, start: start };

  // Reveal and redact the static page if the hydration callback never arrives.
  setTimeout(function () {
    if (root.getAttribute('data-clean') === 'pending') start();
  }, 8000);
})
