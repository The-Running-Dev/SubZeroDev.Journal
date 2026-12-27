// Fast checks of the exact plugin-inlined script, without a browser process.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { runInNewContext } from 'node:vm';
import { it } from 'node:test';

const require = createRequire(import.meta.url);
const siteDir = fileURLToPath(new URL('../../docs/', import.meta.url));
const config = JSON.parse(readFileSync(join(siteDir, 'clean-mode.json'), 'utf8'));
const script = require('../../docs/plugins/clean-mode.cjs')({ siteDir })
  .injectHtmlTags().headTags.find(tag => tag.tagName === 'script').innerHTML;
const key = 'subzerodev-journal-referrer';

function load(referrer, saved = null, blocked = false) {
  const values = new Map(saved ? [[key, saved]] : []);
  const attrs = new Map();
  let reads = 0;
  let writes = 0;
  let timers = 0;
  const env = {
    URL,
    document: {
      referrer,
      documentElement: { setAttribute: (k, v) => attrs.set(k, v) }
    },
    location: { hostname: 'blog.subzerodev.com' },
    localStorage: {
      getItem: name => { reads++; return values.get(name) ?? null; },
      setItem: (name, value) => { writes++; values.set(name, value); },
      removeItem: name => { if (blocked) throw Error('Storage blocked'); values.delete(name); }
    },
    window: {},
    setTimeout: () => { timers++; }
  };
  runInNewContext(script, env);
  return { mode: attrs.get('data-clean'), scrub: env.window.__subzerodevCleanMode?.scrub,
    saved: values.get(key), reads, writes, timers };
}

it('only the exact apex referrer enables the document', () => {
  for (const referrer of ['https://subzerodev.com/', 'http://subzerodev.com/path?q=1']) {
    assert.equal(load(referrer).mode, 'pending');
    assert.equal(load(referrer, null, true).mode, 'pending');
  }
  for (const referrer of ['', 'not a URL', 'https://blog.subzerodev.com/', 'https://www.subzerodev.com/',
    'https://portfolio.subzerodev.com/', 'https://subzerodev.com.evil.example/', 'https://evilsubzerodev.com/',
    'https://subzerodev.com@evil.example/', 'https://google.com/', 'ftp://subzerodev.com/']) {
    const current = load(referrer, 'subzerodev.com');
    assert.equal(current.mode, undefined, referrer);
    assert.equal(current.scrub, undefined, referrer);
    assert.equal(current.saved, undefined, referrer);
    assert.equal(current.timers, 0, referrer);
    assert.equal(current.reads + current.writes, 0, referrer);
  }
  const qualified = load('https://subzerodev.com/', 'subzerodev.com');
  assert.equal(qualified.saved, undefined);
  assert.equal(qualified.reads + qualified.writes, 0);
  assert.equal(load('', 'subzerodev.com', true).mode, undefined);
});

it('masks literal text without changing its grammar or whitespace', () => {
  const { scrub } = load('https://subzerodev.com/');
  for (const [raw, expected] of [
    ['What the Fuck Did I Build This Weekend?', 'What the F*** Did I Build This Weekend?'],
    ['I Made Claude Code Shut the Fuck Up', 'I Made Claude Code Shut the F*** Up'],
    ["I don't give a fuck.", "I don't give a f***."],
    ['A fucking hour.  The deployment is fucked!', 'A f***ing hour.  The deployment is f***ed!'],
    ['We had a shitload of work.', 'We had a s***load of work.'],
    ["Holy SHIT! FuCk's and fuck’s.", "Holy S***! F***'s and f***’s."],
    ['class assume shell cocktail éass assé ass_2', 'class assume shell cocktail éass assé ass_2']
  ]) {
    assert.equal(scrub(raw), expected, raw);
    assert.equal(scrub(expected), expected, raw);
    assert.equal(raw.length, expected.length, raw);
  }
});

it('redacts every configured term and preserves original possessives', () => {
  const { scrub } = load('https://subzerodev.com/');
  for (const [word, mask] of Object.entries(config.redactions)) {
    assert.equal(scrub(word), mask, word);
    assert.equal(scrub(word.toUpperCase()), mask.toUpperCase(), word);
    assert.equal(scrub(word + "'s"), mask + "'s", word);
    assert.equal(scrub(word + '’s'), mask + '’s', word);
    assert.equal(scrub(mask), mask, word);
    assert.equal(word.length, mask.length, word);
  }
});
