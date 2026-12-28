// Browser checks of the built site's masthead and Clean Mode: the shared package's accessibility audit in both colour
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

async function open(path, width = 1280, referer) {
  const page = await browser.newPage({ viewport: { width, height: 800 } });
  const problems = [];
  page.on('pageerror', error => problems.push(error.message));
  try {
    // Only this site's own requests: the checks do not depend on anything else being reachable.
    await page.route(url => url.origin !== origin, route => route.abort());
    const response = await page.goto(origin + path, { waitUntil: 'load', referer });
    assert.equal(response.status(), 200, `${path} was not served`);
    await page.locator('html[data-has-hydrated="true"]').waitFor();
    return { page, problems };
  } catch (error) {
    await page.close();
    throw error;
  }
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

// Compare the two presentations of the *same* artifact. The corpus, tag
// counts, ranking and first-page contents can grow; never pin those to today's
// totals. Tokenize independently of the inlined DOM filter and also pin
// concrete redaction examples so changing the configuration cannot silently
// make these assertions vacuous.
const redactions = JSON.parse(await readFile(new URL('../../docs/clean-mode.json', import.meta.url), 'utf8')).redactions;
function expectedMask(text) {
  return text.replace(/[\p{L}\p{N}\p{M}_]+/gu, word => {
    const key = word.toLowerCase();
    if (!Object.hasOwn(redactions, key)) return word;
    return Array.from(word, (letter, i) => redactions[key][i] === '*' ? '*' : letter).join('');
  });
}

async function assertModes(raw, clean) {
  assert.equal(await raw.locator('html').getAttribute('data-clean'), null);
  await clean.locator('html[data-clean="on"]').waitFor();
  assert.equal(await clean.evaluate(() => new URL(document.referrer).hostname), 'subzerodev.com');
}

async function withModes(path, check) {
  let raw, clean;
  try {
    raw = await open(path);
    // As in the keyboard regression above, use an HTTP referrer for the
    // local HTTP artifact server; do not make real network requests.
    clean = await open(path, 1280, 'http://subzerodev.com/');
    await assertModes(raw.page, clean.page);
    await check(raw.page, clean.page);
    assert.deepEqual(raw.problems, [], 'direct visit page errors');
    assert.deepEqual(clean.problems, [], 'apex-referred visit page errors');
  } finally {
    await raw?.page.close();
    await clean?.page.close();
  }
}

// Compare prose and heading text across inline highlight/formatting elements,
// without treating code samples or editable fields as reader-facing prose.
async function renderedEntries(page, selector) {
  return page.locator(selector).evaluateAll(entries => entries.map(entry => ({
    title: entry.querySelector('h2')?.textContent ?? '',
    prose: [...entry.querySelectorAll('p:not(:has(code,pre,kbd,samp,input,textarea))')].map(p => p.innerText),
    hrefs: [...entry.querySelectorAll('a[href]')].map(a => a.getAttribute('href')),
    labels: [...entry.querySelectorAll('[aria-label]')].map(a => a.getAttribute('aria-label')),
    marks: [...entry.querySelectorAll('mark')].map(m => m.textContent)
  })));
}

function compareEntries(raw, clean, label) {
  assert.ok(raw.length > 0, `${label}: no entries rendered`);
  assert.equal(clean.length, raw.length, `${label}: entry count`);
  let changed = 0;
  for (const [i, entry] of raw.entries()) {
    const actual = clean[i];
    const context = `${label}, entry ${i + 1} (${entry.title})`;
    assert.equal(actual.title, expectedMask(entry.title), `${context}: title`);
    assert.deepEqual(actual.prose, entry.prose.map(expectedMask), `${context}: excerpts`);
    assert.deepEqual(actual.hrefs, entry.hrefs, `${context}: destination URLs/order`);
    assert.deepEqual(actual.labels, entry.labels.map(expectedMask), `${context}: accessible labels`);
    // Highlight nodes must survive; a match may be just one part of a word,
    // so the enclosing title/excerpt is the redaction oracle, not the mark alone.
    assert.deepEqual(actual.marks.map(m => m.length), entry.marks.map(m => m.length), `${context}: highlight boundaries`);
    if (actual.title !== entry.title || actual.prose.some((p, j) => p !== entry.prose[j])) changed++;
  }
  return changed;
}

async function suggestions(page, query) {
  const search = page.locator('header').getByRole('textbox', { name: 'Search' });
  await search.fill(query);
  const list = page.getByRole('listbox');
  await list.getByRole('option').first().waitFor();
  await list.getByRole('link', { name: 'See all results' }).waitFor();
  assert.equal(await page.locator('header input').inputValue(), query, 'typed query must remain literal');
  return list.getByRole('option').evaluateAll(options => options.map(option => ({
    text: option.innerText,
    marks: [...option.querySelectorAll('mark')].map(mark => mark.textContent)
  })));
}

function compareSuggestions(raw, clean, query) {
  assert.ok(raw.length > 0, 'autocomplete produced no suggestions');
  assert.deepEqual(clean.map(x => x.text), raw.map(x => expectedMask(x.text)), 'autocomplete text/order');
  assert.deepEqual(clean.map(x => x.marks.map(m => m.length)), raw.map(x => x.marks.map(m => m.length)), 'autocomplete highlight boundaries');
  assert.ok(raw.some((entry, i) => entry.marks.some((mark, j) =>
    mark.toLowerCase() === query && clean[i].marks[j] === expectedMask(mark) && mark !== clean[i].marks[j]
  )), 'autocomplete must actually redact a highlighted match');
}

async function searchResults(page, query) {
  await page.getByRole('link', { name: 'See all results' }).click();
  await page.waitForURL(url => url.pathname.replace(/\/$/, '') === '/search' && url.searchParams.get('q') === query);
  const count = page.getByText(/^\d+ documents? found$/);
  await count.waitFor();
  await page.locator('article').first().waitFor();
  assert.equal(await page.getByRole('searchbox', { name: 'Search' }).inputValue(), query);
  return { count: await count.textContent(), entries: await renderedEntries(page, 'article') };
}

async function topicIndex(page) {
  await page.getByRole('link', { name: 'Topics', exact: true }).click();
  const main = page.locator('main');
  await main.getByRole('heading', { name: 'Topics', exact: true }).waitFor();
  return main.evaluate(el => ({
    text: el.innerText,
    links: [...el.querySelectorAll('a[href]')].map(a => a.getAttribute('href'))
  }));
}

async function tagListing(page, name) {
  await page.locator('main').getByRole('link', { name, exact: true }).click();
  const heading = page.locator('main h1').filter({ hasText: 'posts tagged with' });
  await heading.waitFor();
  return {
    heading: await heading.textContent(),
    entries: await renderedEntries(page, 'main article'),
    sidebar: await page.getByRole('navigation', { name: 'Blog recent posts navigation' })
      .locator('a').evaluateAll(links => links.map(a => ({ href: a.getAttribute('href'), text: a.textContent })))
  };
}

async function articleSnapshot(page) {
  const article = page.locator('main article');
  // The article title is the first H1. Authored content can also contain H1s
  // (notably the Codex article); include those in the heading comparison.
  await article.locator('h1').first().waitFor();
  return article.evaluate(el => ({
    title: el.querySelector('h1').textContent,
    headings: [...el.querySelectorAll('h1,h2,h3,h4,h5,h6')].filter(h => h !== el.querySelector('h1')).map(h => h.textContent.replace(/\u200b/g, '')),
    prose: [...el.querySelectorAll('p:not(:has(code,pre,kbd,samp,input,textarea))')].map(p => p.innerText),
    hrefs: [...el.querySelectorAll('a[href]')].map(a => a.getAttribute('href')),
    code: [...el.querySelectorAll('pre,code,kbd,samp')].map(node => node.textContent)
  }));
}

describe('Clean Mode discovery and article regressions on the built site', () => {
  it('redacts dynamic search suggestions, highlights and all full result titles/excerpts without changing ranking or URLs', async () => withModes('/', async (raw, clean) => {
    const query = 'fuck';
    const rawSuggestions = await suggestions(raw, query);
    const cleanSuggestions = await suggestions(clean, query);
    compareSuggestions(rawSuggestions, cleanSuggestions, query);

    const r = await searchResults(raw, query);
    const c = await searchResults(clean, query);
    await assertModes(raw, clean);
    assert.equal(c.count, r.count, 'search count');
    assert.ok(compareEntries(r.entries, c.entries, 'full search results') > 0, 'no search result was redacted');
    assert.ok(r.entries.some((entry, i) => entry.prose.some((p, j) => p !== c.entries[i].prose[j])), 'no result excerpt was redacted');
    assert.ok(r.entries.some((entry, i) => entry.marks.some((m, j) =>
      /^fuck$/i.test(m) && c.entries[i].marks[j] === m[0] + '***'
    )), 'no full-results highlighted match was redacted');
    assert.equal(await raw.locator('h1').textContent(), 'Search results for "fuck"');
    assert.equal(await clean.locator('h1').textContent(), 'Search results for "f***"');

    // Open a second search through the real masthead after SPA navigation and
    // change its query in place. Select the known Codex result in both modes.
    compareSuggestions(await suggestions(raw, 'bullshit'), await suggestions(clean, 'bullshit'), 'bullshit');
    for (const [page, title] of [
      [raw, 'I Made Codex Shut the Fuck Up Too'],
      [clean, 'I Made Codex Shut the F*** Up Too']
    ]) {
      await page.getByRole('combobox', { name: 'Search' }).fill('shut the fuck up');
      const option = page.getByRole('option', { name: title, exact: true });
      await option.waitFor();
      assert.equal(await page.locator('header input').inputValue(), 'shut the fuck up');
      await option.click();
      await page.waitForURL(/\/i-made-codex-shut-the-fuck-up-too\/?$/);
      assert.equal(await page.locator('main article h1').first().textContent(), title);
    }
    await assertModes(raw, clean);
  }));

  it('preserves topic counts and routes while redacting the AI and Absurdity tag cards, labels and recent-post sidebar', async () => withModes('/', async (raw, clean) => {
    let redactedEntries = 0;
    for (const tag of ['AI', 'Absurdity']) {
      assert.deepEqual(await topicIndex(clean), await topicIndex(raw), 'topic index labels, counts and routes');
      const r = await tagListing(raw, tag);
      const c = await tagListing(clean, tag);
      await assertModes(raw, clean);
      assert.equal(c.heading, r.heading, `${tag}: published count`);
      redactedEntries += compareEntries(r.entries, c.entries, `${tag} tag`);
      assert.ok(r.sidebar.length > 0, `${tag}: recent posts sidebar missing`);
      assert.deepEqual(c.sidebar, r.sidebar.map(x => ({ ...x, text: expectedMask(x.text) })), `${tag}: recent post titles and routes`);
    }
    assert.ok(redactedEntries > 0, 'tag listings exercised no profanity; refresh the representative tag selection');
  }));

  for (const article of [
    { path: '/profanity-is-just-fucking-language/', raw: 'Profanity Is Just Fucking Language, Motherfucker',
      clean: 'Profanity Is Just F***ing Language, Motherf***er', phrase: 'I love the word fuck.', masked: 'I love the word f***.',
      heading: ['Eat My Ass', 'Eat My A**'] },
    { path: '/practical-ai-literacy-and-the-generational-bullshit/', raw: 'Practical AI Literacy and the Generational Bullshit',
      clean: 'Practical AI Literacy and the Generational Bulls***', phrase: 'Just use Claude to sort that shit out for you.', masked: 'Just use Claude to sort that s*** out for you.',
      heading: ['I Feel Like a Fucking Magician', 'I Feel Like a F***ing Magician'] },
    { path: '/i-made-codex-shut-the-fuck-up-too/', raw: 'I Made Codex Shut the Fuck Up Too',
      clean: 'I Made Codex Shut the F*** Up Too', phrase: 'Because they fucking do.', masked: 'Because they f***ing do.', protectedCode: true },
    { path: '/the-llama-has-been-cleared-of-all-charges/', raw: 'The Llama Has Been Cleared of All Charges',
      clean: 'The Llama Has Been Cleared of All Charges', phrase: 'the wrong fucking person.', masked: 'the wrong f***ing person.' }
  ]) {
    it(`preserves the article content and code while redacting prose: ${article.path}`, async () => withModes(article.path, async (raw, clean) => {
      const r = await articleSnapshot(raw);
      const c = await articleSnapshot(clean);
      assert.equal(r.title, article.raw);
      assert.equal(c.title, article.clean);
      assert.ok(r.prose.some(p => p.includes(article.phrase)), 'raw representative phrase missing');
      assert.ok(c.prose.some(p => p.includes(article.masked)), 'masked representative phrase missing');
      if (article.heading) {
        assert.ok(r.headings.includes(article.heading[0]), 'raw subheading missing');
        assert.ok(c.headings.includes(article.heading[1]), 'masked subheading missing');
      }
      assert.deepEqual(c.headings, r.headings.map(expectedMask), 'article subheadings');
      assert.deepEqual(c.prose, r.prose.map(expectedMask), 'article prose');
      assert.deepEqual(c.hrefs, r.hrefs, 'article and permalink URLs');
      assert.deepEqual(c.code, r.code, 'literal code samples');
      if (article.protectedCode) {
        assert.ok(r.code.some(code => code.includes('shut the fuck up')), 'protected profanity fixture disappeared from code');
      }
      // Returning directly on the same browser session must not inherit mode.
      const response = await clean.goto(origin + article.path, { waitUntil: 'load' });
      assert.equal(response.status(), 200);
      await clean.locator('html[data-has-hydrated="true"]').waitFor();
      assert.equal(await clean.locator('html').getAttribute('data-clean'), null);
      assert.deepEqual(await articleSnapshot(clean), r, 'direct return must restore the original article');
    }));
  }
});
