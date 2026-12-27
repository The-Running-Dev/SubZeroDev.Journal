// Browser checks of the built site's masthead: the shared package's accessibility audit in both colour
// modes, and what the Journal's adoption has to show (the package's S7.4): the colour mode, text size and
// focus mode controls, the mobile drawer at 375 px, and the preset's link colour in each mode.
//
// `npm test` here, after the site is built. SITE_DIR names the built site (default `../../artifacts/docs`).
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, join, normalize, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { after, before, describe, it } from 'node:test';
import { chromium } from 'playwright';
import { auditMasthead } from 'subzerodev-platform-ui-masthead/audit';
import { darkTheme, lightTheme } from 'subzerodev-platform-ui-masthead/presets/subzerodev';

const siteDir = process.env.SITE_DIR
  ? resolve(process.env.SITE_DIR)
  : fileURLToPath(new URL('../../artifacts/docs', import.meta.url));
// A post, because focus mode is offered on posts only.
const post = '/a-lot-of-moving-parts/';
const pages = ['/', '/journal/', '/about/', post];
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg'
};

let server;
let browser;
let origin;

async function lookup(pathname) {
  const clean = normalize(decodeURIComponent(pathname));
  for (const candidate of [clean, `${clean}.html`, join(clean, 'index.html')]) {
    try {
      const file = join(siteDir, candidate);
      return { body: await readFile(file), type: types[extname(file)] };
    } catch {
      /* try the next one */
    }
  }
  return undefined;
}

before(async () => {
  server = createServer(async (request, response) => {
    const found = await lookup(new URL(request.url, 'http://localhost').pathname);
    if (!found) return response.writeHead(404).end();
    response.writeHead(200, { 'content-type': found.type ?? 'application/octet-stream' }).end(found.body);
  });
  await new Promise(done => server.listen(0, '127.0.0.1', done));
  origin = `http://127.0.0.1:${server.address().port}`;
  browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH });
});

after(async () => {
  await browser?.close();
  server?.close();
});

async function open(path, width = 1280) {
  const page = await browser.newPage({ viewport: { width, height: 800 } });
  const problems = [];
  page.on('pageerror', error => problems.push(error.message));
  // Only this site's own requests: the checks do not depend on anything else being reachable.
  await page.route(url => url.origin !== origin, route => route.abort());
  const response = await page.goto(origin + path, { waitUntil: 'load' });
  assert.equal(response.status(), 200, `${path} was not served`);
  await page.locator('html[data-has-hydrated="true"]').waitFor();
  return { page, problems };
}

const themeButton = page => page.getByRole('button', { name: 'Dark theme' });

const colorMode = mode => ({
  name: mode,
  apply: async page => {
    const current = await page.locator('html').getAttribute('data-theme');
    if (current !== mode) await themeButton(page).click();
    await page.locator(`html[data-theme="${mode}"]`).waitFor();
  }
});

describe('masthead accessibility audit', () => {
  for (const path of pages) {
    it(`passes on ${path} in both colour modes`, async () => {
      const { page } = await open(path);
      const result = await auditMasthead(page, { themes: [colorMode('dark'), colorMode('light')] });
      assert.deepEqual(result.ok ? [] : result.errors, []);
      await page.close();
    });
  }
});

describe('masthead behaviour', () => {
  it('changes colour mode, text size and focus mode from the reading controls', async () => {
    const { page, problems } = await open(post);
    const html = page.locator('html');

    const mode = await html.getAttribute('data-theme');
    await themeButton(page).click();
    assert.notEqual(await html.getAttribute('data-theme'), mode);

    const size = await html.getAttribute('data-journal-text-size');
    await page.getByRole('button', { name: /^Text size/ }).click();
    assert.notEqual(await html.getAttribute('data-journal-text-size'), size);

    const focus = await html.getAttribute('data-journal-focus');
    await page.getByRole('button', { name: /^Focus mode/ }).click();
    assert.notEqual(await html.getAttribute('data-journal-focus'), focus);

    assert.deepEqual(problems, []);
    await page.close();
  });

  it("gives links the preset's colour in each mode", async () => {
    const { page } = await open('/');
    for (const [mode, theme] of [['dark', darkTheme], ['light', lightTheme]]) {
      await colorMode(mode).apply(page);
      const colour = await page
        .locator('.mh-masthead')
        .evaluate(el => getComputedStyle(el).getPropertyValue('--mh-color-link').trim());
      assert.equal(colour.toLowerCase(), theme.tokens.colorLink.toLowerCase(), mode);
    }
    await page.close();
  });

  it('opens the sidebar at 375 px, follows a link and closes it', async () => {
    const { page, problems } = await open('/', 375);
    await page.locator('.mh-nav-slot .navbar__toggle').click();
    const drawer = page.locator('.navbar-sidebar');
    await drawer.waitFor();
    await drawer.getByRole('link', { name: 'About' }).click();
    await page.waitForURL(/\/about\/?$/);
    await drawer.waitFor({ state: 'hidden' });
    assert.deepEqual(problems, []);
    await page.close();
  });
});

describe('clean mode on the production artifact', () => {
  it('masks the keyboard article only with the apex referrer, then restores original text on direct entry', async () => {
    const path = '/one-fucking-guy-and-a-worn-out-keyboard/';
    const page = await browser.newPage();
    const problems = [];
    page.on('pageerror', error => problems.push(error.message));
    try {
      await page.route(url => url.origin !== origin, route => route.abort());
      // The artifact server is HTTP; use an HTTP referrer here to avoid a
      // downgrade suppressing it. HTTPS apex clicks are covered by the fixture.
      const response = await page.goto(origin + path, { referer: 'http://subzerodev.com/', waitUntil: 'load' });
      assert.equal(response.status(), 200);
      assert.equal(await page.evaluate(() => new URL(document.referrer).hostname), 'subzerodev.com');
      await page.locator('html[data-has-hydrated="true"][data-clean="on"]').waitFor();
      // Docusaurus adds a zero-width permalink character to heading text.
      // Assert the entire visible heading, ignoring only that anchor marker.
      const heading = page.locator('h2').filter({ hasText: /^What the / });
      await heading.waitFor();
      assert.equal((await heading.textContent()).replace(/\u200b/g, ''), 'What the F*** Did I Build This Weekend?');

      await page.goto(origin + path, { waitUntil: 'load' });
      await page.locator('html[data-has-hydrated="true"]').waitFor();
      assert.equal(await page.locator('html').getAttribute('data-clean'), null);
      await heading.waitFor();
      assert.equal((await heading.textContent()).replace(/\u200b/g, ''), 'What the Fuck Did I Build This Weekend?');
      assert.deepEqual(problems, []);
    } finally {
      await page.close();
    }
  });
});
