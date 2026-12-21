const fs = require('node:fs');
const path = require('node:path');

// Clean mode: visitors referred by a host in clean-mode.json read the Journal
// with the listed words removed. See src/clean-mode/head.js for the behaviour.
module.exports = function cleanMode({ siteDir }) {
  const configPath = path.join(siteDir, 'clean-mode.json');
  const headPath = path.join(siteDir, 'src', 'clean-mode', 'head.js');

  return {
    name: 'clean-mode',
    getPathsToWatch: () => [configPath, headPath],
    getClientModules: () => [path.join(siteDir, 'src', 'clean-mode', 'client.js')],
    injectHtmlTags() {
      const { referrers, words } = JSON.parse(fs.readFileSync(configPath, 'utf8'));
      if (!Array.isArray(referrers) || !Array.isArray(words) || words.some((w) => typeof w !== 'string' || !w.trim())) {
        throw new Error('clean-mode.json needs a "referrers" array and a "words" array of non-empty strings.');
      }
      // "<" escaped so no word can close the script element early.
      const config = JSON.stringify({ referrers, words }).replace(/</g, '\\u003c');
      const script = `${fs.readFileSync(headPath, 'utf8').trim()}(${config});`;
      return {
        headTags: [
          {
            tagName: 'style',
            innerHTML: [
              // opacity, not visibility: a descendant can set itself visible again.
              'html[data-clean="pending"] body { opacity: 0 !important; pointer-events: none; }',
              'html[data-clean="pending"]::after {',
              '  content: ""; position: fixed; top: 50%; left: 50%;',
              '  width: 2.5rem; height: 2.5rem; margin: -1.25rem 0 0 -1.25rem;',
              '  border: 3px solid rgba(124, 135, 151, 0.25); border-top-color: #7c8797;',
              '  border-radius: 50%; animation: clean-mode-spin 0.8s linear infinite;',
              '}',
              '@keyframes clean-mode-spin { to { transform: rotate(360deg); } }',
              '@media (prefers-reduced-motion: reduce) { html[data-clean="pending"]::after { animation-duration: 2.4s; } }'
            ].join('\n')
          },
          { tagName: 'script', innerHTML: script }
        ]
      };
    }
  };
};
