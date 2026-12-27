const fs = require('node:fs');
const path = require('node:path');

// Clean mode: visitors referred by a host in clean-mode.json read the Journal
// with the configured words masked. See src/clean-mode/head.js for the behaviour.
module.exports = function cleanMode({ siteDir }) {
  const configPath = path.join(siteDir, 'clean-mode.json');
  const headPath = path.join(siteDir, 'src', 'clean-mode', 'head.js');

  return {
    name: 'clean-mode',
    getPathsToWatch: () => [configPath, headPath],
    getClientModules: () => [path.join(siteDir, 'src', 'clean-mode', 'client.js')],
    injectHtmlTags() {
      const { referrers, redactions } = JSON.parse(fs.readFileSync(configPath, 'utf8'));
      if (!Array.isArray(referrers) || !referrers.length ||
          referrers.some(host => typeof host !== 'string' || !/^[a-z0-9]+(?:[.-][a-z0-9]+)*$/.test(host)) ||
          !redactions || typeof redactions !== 'object' || Array.isArray(redactions) ||
          !Object.keys(redactions).length ||
          Object.entries(redactions).some(([word, mask]) =>
            !/^[a-z]+$/.test(word) || typeof mask !== 'string' || mask.length !== word.length ||
            !mask.includes('*') || [...mask].some((letter, i) => letter !== '*' && letter !== word[i]))) {
        throw new Error('clean-mode.json needs exact lowercase referrer hosts and same-length redaction masks (original letters or asterisks).');
      }
      // "<" escaped so no configuration value can close the script element early.
      const config = JSON.stringify({ referrers, redactions }).replace(/</g, '\\u003c');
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
