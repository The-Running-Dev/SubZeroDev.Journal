// Exercise the actual inlined script and route callback in Chromium, using
// controlled documents on distinct origins (no external network required).
import assert from 'node:assert/strict';
import { readFileSync, mkdtempSync, writeFileSync, mkdirSync, rmSync, copyFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { after, before, describe, it } from 'node:test';
import { chromium } from 'playwright';

const require = createRequire(import.meta.url);
const plugin = require('../../docs/plugins/clean-mode.cjs');
const siteDir = fileURLToPath(new URL('../../docs/', import.meta.url));
const config = JSON.parse(readFileSync(join(siteDir, 'clean-mode.json'), 'utf8'));
const tags = plugin({ siteDir }).injectHtmlTags().headTags;
const head = tags.map(({ tagName, innerHTML }) => '<' + tagName + '>' + innerHTML + '</' + tagName + '>').join('');
const client = readFileSync(join(siteDir, 'src/clean-mode/client.js'), 'utf8');
const journal = 'https://blog.subzerodev.com';
const apex = 'https://subzerodev.com';
const legacyKey = 'subzerodev-journal-referrer';
const rawHeading = 'What the Fuck Did I Build This Weekend?';
const cleanHeading = 'What the F*** Did I Build This Weekend?';
const fixture = '<!doctype html><html><head><title>One Fucking Guy</title>' + head + '</head><body>' +
  '<h1>' + rawHeading + '</h1><p id="split">What the <strong>Fu</strong><em>ck</em>?</p>' +
  '<p id="fragment">Fucking <em>awesome</em>, but shit happens.</p>' +
  '<p id="protected"><code><span>fuck</span></code><kbd>shit</kbd></p>' +
  '<a id="link" href="/fuck/" title="What the fuck" aria-label="Fuck it">Link</a>' +
  '<img id="image" alt="Fucking keyboard" src="/image.png">' +
  '<div id="separate">fu</div><div>ck</div><div id="dynamic"></div>' +
  '<script type="module">' + client + '\nonRouteDidUpdate();</script></body></html>';

let browser;
before(async () => {
  browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH });
});
after(async () => { await browser?.close(); });

async function usePage(fn, { legacy = false, blockedStorage = false } = {}) {
  const page = await browser.newPage();
  const problems = [];
  page.on('pageerror', error => problems.push(error.message));
  try {
    await page.route('**/*', async route => {
      const url = new URL(route.request().url());
      if (url.origin !== journal) {
        return route.fulfill({ contentType: 'text/html', body: '<!doctype html><a href="' + journal + '/entry/">Journal</a>' });
      }
      if (url.pathname === '/seed/') {
        return route.fulfill({ contentType: 'text/html', body: '<!doctype html><script>localStorage.setItem("' + legacyKey + '","subzerodev.com")</script>' });
      }
      if (url.pathname === '/image.png') return route.fulfill({ status: 404 });
      return route.fulfill({ contentType: 'text/html', body: fixture });
    });
    if (legacy) await page.goto(journal + '/seed/');
    if (blockedStorage) await page.addInitScript(() => {
      Object.defineProperty(window, 'localStorage', { get() { throw new Error('Storage blocked'); } });
    });
    await fn(page);
    assert.deepEqual(problems, []);
  } finally { await page.close(); }
}

async function from(page, source) {
  await page.goto(source + '/');
  await page.getByRole('link', { name: 'Journal' }).click();
  await page.waitForURL(journal + '/entry/');
}
async function clean(page) {
  await page.locator('html[data-clean="on"]').waitFor();
  assert.equal(await page.locator('h1').textContent(), cleanHeading);
}
async function raw(page) {
  await page.locator('h1').waitFor();
  assert.equal(await page.locator('html').getAttribute('data-clean'), null);
  assert.equal(await page.locator('h1').textContent(), rawHeading);
  assert.equal(await page.evaluate(() => typeof window.__subzerodevCleanMode), 'undefined');
}

describe('Clean mode entry and migration', () => {
  it('activates only on an actual click from the exact apex hostname', async () => usePage(async page => {
    await from(page, apex);
    assert.equal(new URL(await page.evaluate(() => document.referrer)).hostname, 'subzerodev.com');
    await clean(page);
    assert.equal(await page.evaluate(key => localStorage.getItem(key), legacyKey), null);
  }));
  it('ignores a saved legacy referrer on a direct visit and removes it', async () => usePage(async page => {
    await page.goto(journal + '/entry/');
    await raw(page);
    assert.equal(await page.evaluate(key => localStorage.getItem(key), legacyKey), null);
  }, { legacy: true }));
  for (const source of ['https://portfolio.subzerodev.com', 'https://www.subzerodev.com', 'https://subzerodev.com.evil.example', 'https://notsubzerodev.com', 'https://www.google.com']) {
    it('does not activate from ' + source, async () => usePage(async page => {
      await from(page, source);
      assert.equal(new URL(await page.evaluate(() => document.referrer)).hostname, new URL(source).hostname);
      await raw(page);
    }));
  }
  it('keeps the active document clean on SPA navigation, but not a fresh direct document', async () => usePage(async page => {
    await from(page, apex);
    await clean(page);
    await page.evaluate(() => {
      history.pushState({}, '', '/another/');
      document.querySelector('h1').textContent = 'One Fucking Guy';
      window.__subzerodevCleanMode.start();
    });
    assert.equal(await page.locator('h1').textContent(), 'One F***ing Guy');
    await page.goto(journal + '/entry/');
    await raw(page);
  }));
  it('does not need storage access for an actual qualifying referrer', async () => usePage(async page => {
    await from(page, apex);
    await clean(page);
  }, { blockedStorage: true }));
  it('does not need storage access for a direct visit', async () => usePage(async page => {
    await page.goto(journal + '/entry/');
    await raw(page);
  }, { blockedStorage: true }));
});

describe('Redaction', () => {
  it('preserves grammar, spacing, case, punctuation, possessives and every configured word', async () => usePage(async page => {
    await from(page, apex);
    await clean(page);
    const cases = [
      ['What the Fuck Did I Build This Weekend?', 'What the F*** Did I Build This Weekend?'],
      ['I Made Claude Code Shut the Fuck Up', 'I Made Claude Code Shut the F*** Up'],
      ["I don't give a fuck.", "I don't give a f***."],
      ['We had a shitload of work.', 'We had a s***load of work.'],
      ['A fucking hour.  The deployment is fucked!', 'A f***ing hour.  The deployment is f***ed!'],
      ["Holy SHIT!  FuCk's and fuck’s.", "Holy S***!  F***'s and f***’s."],
      ['class assume shell cocktail éass assé ass_2', 'class assume shell cocktail éass assé ass_2'],
      ...Object.entries(config.redactions)
    ];
    const result = await page.evaluate(cases => cases.map(([original]) => {
      const mask = window.__subzerodevCleanMode.scrub;
      return [mask(original), mask(mask(original))];
    }), cases);
    assert.deepEqual(result, cases.map(([, expected]) => [expected, expected]));
  }));
  it('keeps inline markup, literals and URLs and masks reader-facing attributes', async () => usePage(async page => {
    await from(page, apex);
    await clean(page);
    assert.equal(await page.locator('#split').textContent(), 'What the F***?');
    assert.equal(await page.locator('#split strong').textContent(), 'F*');
    assert.equal(await page.locator('#split em').textContent(), '**');
    assert.equal(await page.locator('#fragment').textContent(), 'F***ing awesome, but s*** happens.');
    assert.equal(await page.locator('#protected code').textContent(), 'fuck');
    assert.equal(await page.locator('#protected kbd').textContent(), 'shit');
    assert.equal(await page.locator('#separate').textContent(), 'fu');
    assert.equal(await page.locator('#link').getAttribute('href'), '/fuck/');
    assert.equal(await page.locator('#link').getAttribute('title'), 'What the f***');
    assert.equal(await page.locator('#link').getAttribute('aria-label'), 'F*** it');
    assert.equal(await page.locator('#image').getAttribute('alt'), 'F***ing keyboard');
    assert.equal(await page.title(), 'One F***ing Guy');
  }));
  it('redacts dynamic and partial inline updates without mutating code or looping', async () => usePage(async page => {
    await from(page, apex);
    await clean(page);
    await page.evaluate(() => {
      document.querySelector('#dynamic').innerHTML = '<p>Holy <b>sh</b><i>it</i>!</p>';
      document.querySelector('#split strong').firstChild.nodeValue = 'Fu';
      document.querySelector('#protected code span').firstChild.nodeValue = 'shit';
      document.querySelector('#link').setAttribute('title', 'Fuck it');
    });
    await page.waitForFunction(() => document.querySelector('#dynamic').textContent === 'Holy s***!' &&
      document.querySelector('#split').textContent === 'What the F***?' &&
      document.querySelector('#link').title === 'F*** it');
    assert.equal(await page.locator('#protected code').textContent(), 'shit');
    await page.evaluate(() => window.__subzerodevCleanMode.start());
    assert.equal(await page.locator('#split').textContent(), 'What the F***?');
  }));
  it('rejects invalid mask configuration during the plugin build', () => {
    const dir = mkdtempSync(join(tmpdir(), 'clean-mode-config-'));
    try {
      mkdirSync(join(dir, 'src', 'clean-mode'), { recursive: true });
      copyFileSync(join(siteDir, 'src/clean-mode/head.js'), join(dir, 'src/clean-mode/head.js'));
      for (const invalid of [
        { referrers: ['*.subzerodev.com'], redactions: { fuck: 'f***' } },
        { referrers: ['subzerodev.com'], redactions: { fuck: '' } },
        { referrers: ['subzerodev.com'], redactions: { fuck: 'f**' } },
        { referrers: ['subzerodev.com'], redactions: { fuck: 'duck' } },
        { referrers: ['subzerodev.com'], redactions: { fuck: 'fuck' } },
        { referrers: ['subzerodev.com'], redactions: {} }
      ]) {
        writeFileSync(join(dir, 'clean-mode.json'), JSON.stringify(invalid));
        assert.throws(() => plugin({ siteDir: dir }).injectHtmlTags(), /redaction masks/);
      }
    } finally { rmSync(dir, { recursive: true, force: true }); }
  });
});
