// Clean mode — inlined into <head> by plugins/clean-mode.cjs, ahead of the
// page body, with `config` ({ referrers, words }) from clean-mode.json.
//
// A visitor who arrives from a listed referrer host (or any subdomain of one)
// has that host saved in localStorage. Every later page load, from any source,
// reads the saved host back, so the whole visit — and later visits — stay clean.
// There is deliberately no URL switch: the referrer is the only way in.
//
// While clean mode is pending the body is hidden and a spinner is shown; the
// client module (client.js) removes the words once React has hydrated, then
// reveals the page. Removing them before hydration would make React's markup
// disagree with the server's.
(function (config) {
  var STORAGE_KEY = 'subzerodev-journal-referrer';
  var root = document.documentElement;

  function qualifies(host) {
    if (!host || host === location.hostname) return false;
    return config.referrers.some(function (r) {
      return host === r || host.slice(-(r.length + 1)) === '.' + r;
    });
  }

  var saved = null;
  try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) { /* storage blocked */ }
  var referrer = '';
  try { referrer = document.referrer ? new URL(document.referrer).hostname : ''; } catch (e) { /* bad URL */ }
  if (qualifies(referrer)) {
    saved = referrer;
    try { localStorage.setItem(STORAGE_KEY, referrer); } catch (e) { /* storage blocked */ }
  }
  if (!qualifies(saved)) return;

  root.setAttribute('data-clean', 'pending');

  var escaped = config.words
    .slice()
    .sort(function (a, b) { return b.length - a.length; })
    .map(function (w) { return w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); });
  var WORDS = new RegExp('\\b(?:' + escaped.join('|') + ')(?:[\'\u2019]s)?\\b', 'gi');
  var CAP = '\u0001'; // marks a removed word that opened a sentence
  var GAP = '\u0002'; // marks any other removed word

  function scrub(text) {
    WORDS.lastIndex = 0;
    if (!text || !WORDS.test(text)) return text;
    WORDS.lastIndex = 0;
    var out = text.replace(WORDS, function (match, offset, whole) {
      var before = whole.slice(0, offset).replace(/[\s\u0001\u0002]+$/, '');
      var opensSentence = before === '' || /[.!?"\u201c\u2018(>*_]$/.test(before);
      return opensSentence && /^[A-Z]/.test(match) ? CAP : GAP;
    });
    // "Fucking recursion" -> "Recursion"
    out = out.replace(/\u0001[\s\u0001\u0002]*([a-z])/g, function (_, c) { return c.toUpperCase(); });
    // "a fucking idea" -> "an idea"; "an asshole move" -> "a move"
    out = out.replace(/\b([Aa])((?:\s*[\u0001\u0002])+\s*)(?=[aeioAEIO])/g, '$1n$2');
    out = out.replace(/\b([Aa])n((?:\s*[\u0001\u0002])+\s*)(?=[b-df-hj-np-tv-zB-DF-HJ-NP-TV-Z])/g, '$1$2');
    // "Shit Is Going" -> "Is Going", not " Is Going".
    out = out.replace(/^(\s*)[\u0001\u0002][\u0001\u0002\s]*/, '$1');
    out = out.replace(/[\u0001\u0002]/g, '');
    // Tidy the gap a removed word leaves behind.
    out = out.replace(/([^\s]) {2,}/g, '$1 ').replace(/ +([,.;:!?)\u201d])/g, '$1').replace(/([(\u201c]) +/g, '$1');
    return out;
  }

  var SKIP = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEXTAREA: 1, INPUT: 1 };
  var ATTRIBUTES = ['title', 'alt', 'aria-label'];

  function scrubNode(node) {
    if (node.nodeType === 3) {
      var parent = node.parentNode;
      if (parent && SKIP[parent.nodeName]) return;
      var next = scrub(node.nodeValue);
      if (next !== node.nodeValue) node.nodeValue = next;
      return;
    }
    if (node.nodeType !== 1 || SKIP[node.nodeName]) return;
    for (var i = 0; i < ATTRIBUTES.length; i++) {
      var value = node.getAttribute(ATTRIBUTES[i]);
      if (value) {
        var cleaned = scrub(value);
        if (cleaned !== value) node.setAttribute(ATTRIBUTES[i], cleaned);
      }
    }
    for (var child = node.firstChild; child; child = child.nextSibling) scrubNode(child);
  }

  var observer = null;

  function start() {
    scrubNode(document.documentElement);
    if (!observer) {
      // React re-renders (and the search box, and the router) put text back;
      // clean whatever changes. Writes that change nothing end the loop.
      observer = new MutationObserver(function (records) {
        for (var i = 0; i < records.length; i++) {
          var r = records[i];
          if (r.type === 'childList') {
            for (var j = 0; j < r.addedNodes.length; j++) scrubNode(r.addedNodes[j]);
          } else {
            scrubNode(r.target);
          }
        }
      });
      observer.observe(document.documentElement, {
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

  // If the client bundle never arrives, clean the static page and show it
  // rather than leave the spinner up forever.
  setTimeout(function () {
    if (root.getAttribute('data-clean') === 'pending') start();
  }, 8000);
})
