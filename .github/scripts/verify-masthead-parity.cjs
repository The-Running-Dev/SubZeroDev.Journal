const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const captureDir = path.join(process.env.RUNNER_TEMP || '/tmp','masthead-screenshots');
fs.mkdirSync(captureDir,{recursive:true});
const sites = {
  apex: 'https://subzerodev.com/',
  journal: 'https://blog.subzerodev.com/',
  portfolio: 'https://portfolio.subzerodev.com/',
};
const overrides = {
  "journal": ".mh-masthead .navbar__link--active {text-decoration:none;}\n.mh-masthead .navbar-sidebar .menu__link--active {font-weight:700;text-decoration:none;}\n.mh-masthead .reading-controls button:not(.reading-controls__focus) {min-width:2.3rem;justify-content:center;background:color-mix(in srgb,var(--fg) 3%,var(--bg));}\n.mh-masthead .reading-controls .reading-controls__size {min-height:2.52rem;}\n.mh-masthead .reading-controls button:not(.reading-controls__focus):focus-visible {outline:2px solid var(--mh-color-focus);outline-offset:2px;}",
  "portfolio": ".mh-masthead .mh-rule {background-color:transparent;height:0;border-top-color:color-mix(in srgb,var(--mh-color-text) 75%,var(--mh-color-background));}\n.mh-masthead .navbar__link--active {text-decoration:none;}\n.mh-masthead .navbar-sidebar .menu__link--active {font-weight:700;text-decoration:none;}\n.reading-controls button {background:color-mix(in srgb,var(--fg) 3%,var(--bg));}\n.reading-controls button:hover {background:color-mix(in srgb,var(--fg) 3%,var(--bg)) !important;color:var(--fg) !important;}\n.mh-masthead .reading-controls button:focus-visible {outline:2px solid var(--mh-color-focus);outline-offset:2px;}\n.reading-controls .reading-controls__size {min-height:2.52rem;}"
};
const widths = [360, 390, 1363];
const sizes = ['standard', 'large', 'small'];
let rawFailures = 0;
const probe = () => {
  const h = document.querySelector('.mh-masthead');
  if (!h) throw Error('Missing masthead');
  function measure(e) {
    if (!e) return null;
    const s = getComputedStyle(e), r = e.getBoundingClientRect();
    return { width:r.width, height:r.height, left:r.left, right:r.right, top:r.top, bottom:r.bottom,
      background:s.backgroundColor, color:s.color, border:s.borderTopColor, borderWidth:s.borderTopWidth,
      borderStyle:s.borderTopStyle, weight:s.fontWeight, decoration:s.textDecorationLine,
      visible:r.width>0 && r.height>0 && s.visibility === 'visible', minHeight:s.minHeight };
  }
  const size = h.querySelector('.reading-controls button[data-size]');
  const theme = h.querySelector('.reading-controls button[aria-label="Dark theme"], .reading-controls button[aria-label="Light theme"]');
  const nav = h.querySelector('.mh-local a[aria-current="page"], .navbar__link--active');
  return { theme:document.documentElement.dataset.theme, root: getComputedStyle(document.documentElement).fontSize,
    rule:measure(h.querySelector('.mh-rule')), size:measure(size), themeButton:measure(theme),
    nav:measure(nav), sizeMode:size?.dataset.size, header:measure(h),
    brand:measure(h.querySelector('.mh-brand')), meta:measure(h.querySelector('.mh-meta')),
    slogan:measure(h.querySelector('.mh-slogan')), ecosystem:measure(h.querySelector('.mh-ecosystem')),
    viewport:document.documentElement.clientWidth, overflow:h.scrollWidth-h.clientWidth };
};
const eq = (a,b,label) => assert.equal(a,b,label);
const near = (a,b,label,tolerance=1.1) => assert.ok(Math.abs(a-b)<=tolerance, label+': '+a+' vs '+b);
function parity(expected, actual, label) {
  eq(actual.root,expected.root,label+' font size');
  eq(actual.theme,expected.theme,label+' theme');
  eq(actual.sizeMode,expected.sizeMode,label+' reading size');
  eq(actual.rule.border,expected.rule.border,label+' rule colour');
  eq(actual.rule.borderWidth,expected.rule.borderWidth,label+' rule width');
  eq(actual.rule.borderStyle,expected.rule.borderStyle,label+' rule style');
  eq(actual.rule.background,expected.rule.background,label+' rule fill');
  near(actual.rule.height,expected.rule.height,label+' rule height');
  for(const key of ['size','themeButton']) {
    eq(actual[key].background,expected[key].background,label+' '+key+' fill');
    eq(actual[key].color,expected[key].color,label+' '+key+' foreground');
    eq(actual[key].border,expected[key].border,label+' '+key+' border');
    near(actual[key].width,expected[key].width,label+' '+key+' width');
    near(actual[key].height,expected[key].height,label+' '+key+' height');
    assert.ok(actual[key].left>=-1 && actual[key].right<=actual.viewport+1,label+' '+key+' fits viewport');
  }
  if(actual.nav?.visible) {
    eq(actual.nav.decoration,'none',label+' active underline');
    eq(actual.nav.weight,'700',label+' active weight');
    eq(actual.nav.color,expected.nav.color,label+' active colour');
  }
}
function unchanged(raw, after,label) {
  for (const key of ['brand','meta','slogan','ecosystem']) {
    for(const field of ['width','height','left','top']) near(after[key][field],raw[key][field],label+' '+key+' '+field,.2);
  }
  assert.ok(after.overflow<=Math.max(raw.overflow,0)+1,label+' horizontal overflow');
}
async function setSize(page,size) {
  const b=page.locator('.mh-masthead .reading-controls button[data-size]');
  for(let n=0;n<3 && await b.getAttribute('data-size')!==size;n++) {
    await b.click();
    await page.waitForTimeout(100);
  }
  eq(await b.getAttribute('data-size'),size,'text-size control works');
}
async function setTheme(page,theme) {
  await page.mouse.move(1,1);
  const current=await page.evaluate(()=>document.documentElement.dataset.theme);
  if(current!==theme) {
    await page.locator('.mh-masthead .reading-controls button[aria-label="Dark theme"], .mh-masthead .reading-controls button[aria-label="Light theme"]').click();
    await page.waitForFunction(t=>document.documentElement.dataset.theme===t,theme);
  }
  await page.mouse.move(1,1);
  await page.waitForTimeout(300); // Let theme transitions finish; parity compares the actual target colours.
}
async function drawer(page,site,label) {
  if(site==='apex')return;
  const toggle=page.locator('.mh-masthead .navbar__toggle');
  if(!(await toggle.isVisible()))return;
  await toggle.click();
  const active=page.locator('.navbar-sidebar .menu__link--active').first();
  await active.waitFor({state:'visible',timeout:8000}); await page.waitForTimeout(250);
  const style=await active.evaluate(e=>{const s=getComputedStyle(e); return {decoration:s.textDecorationLine,weight:s.fontWeight};});
  eq(style.decoration,'none',label+' drawer active underline');
  eq(style.weight,'700',label+' drawer active weight');
  const close=page.locator('.navbar-sidebar__close').first();
  await close.click();
  await page.mouse.move(1,1);
  await page.waitForTimeout(300);
}
async function waitForPublishedStyles(browser) {
  const end = Date.now()+8*60*1000;
  let attempt=0;
  while(Date.now()<end) {
    const context=await browser.newContext({viewport:{width:1363,height:900}});
    try {
      const expected=await context.newPage();
      await expected.goto(sites.apex,{waitUntil:'domcontentloaded',timeout:45000});
      await expected.locator('.mh-masthead .reading-controls button[data-size]').waitFor({state:'visible',timeout:10000});
      await setTheme(expected,'dark'); await setSize(expected,'standard'); await expected.mouse.move(1,1); await expected.waitForTimeout(300);
      const apex=await expected.evaluate(probe);
      for(const site of ['journal','portfolio']){
        const page=await context.newPage();
        await page.goto(sites[site],{waitUntil:'domcontentloaded',timeout:45000});
        await page.locator('.mh-masthead .reading-controls button[data-size]').waitFor({state:'visible',timeout:10000});
        if(site==='journal') await page.waitForFunction(()=>!!document.documentElement.dataset.journalTextSize);
        if(site==='portfolio') await page.waitForFunction(()=>!!document.documentElement.dataset.textSize);
        await setTheme(page,'dark'); await setSize(page,'standard'); await page.mouse.move(1,1); await page.waitForTimeout(300);
        parity(apex,await page.evaluate(probe),site+' published');
      }
      console.log('Both deployed homepages now match apex at standard size'); return;
    } catch (e) { console.log('Waiting for published styles: attempt '+(++attempt)+' '+e.message); }
    finally {await context.close();}
    await new Promise(resolve=>setTimeout(resolve,20000));
  }
  throw Error('Published styles did not converge within 8 minutes');
}
(async()=>{
  const browser=await chromium.launch();
  try{
    await waitForPublishedStyles(browser);
    for(const width of widths) {
      const contexts={},pages={};
      try {
        for(const [site,url] of Object.entries(sites)) {
          contexts[site]=await browser.newContext({viewport:{width,height:900},deviceScaleFactor:1});
          const page=pages[site]=await contexts[site].newPage();
          await page.goto(url,{waitUntil:'domcontentloaded',timeout:45000});
          await page.locator('.mh-masthead .reading-controls button[data-size]').waitFor({state:'visible'});
          if(site==='journal') await page.waitForFunction(()=>!!document.documentElement.dataset.journalTextSize);
          if(site==='portfolio') await page.waitForFunction(()=>!!document.documentElement.dataset.textSize);
        }
        for(const theme of ['dark','light']) for(const size of sizes) {
          const label=width+'px '+theme+' '+size;
          for(const page of Object.values(pages)) { await setTheme(page,theme); await setSize(page,size); await page.mouse.move(1,1); await page.waitForTimeout(250); }
          const apex=await pages.apex.evaluate(probe);
          if(size==='standard') await pages.apex.locator('.mh-masthead').screenshot({path:path.join(captureDir,'apex-'+width+'-'+theme+'.png'),animations:'disabled'});
          for(const site of ['journal','portfolio']) {
            const page=pages[site], raw=await page.evaluate(probe);
            parity(apex,raw,site+' '+label+' LIVE');
            assert.ok(raw.overflow<=1,site+' '+label+' horizontal overflow');
            console.log('PASS '+site+' '+label+' live rule='+raw.rule.border+' buttons='+raw.size.width.toFixed(2)+'x'+raw.size.height.toFixed(2)+', '+raw.themeButton.width.toFixed(2)+'x'+raw.themeButton.height.toFixed(2)+' overflow='+raw.overflow);
            if(width===390 && theme==='dark' && size==='standard') await drawer(page,site,label);
            if(size==='standard') await page.locator('.mh-masthead').screenshot({path:path.join(captureDir,site+'-'+width+'-'+theme+'.png'),animations:'disabled'});
          }
        }
      } finally {await Promise.all(Object.values(contexts).map(c=>c.close()));}
    }
    console.log('ALL 36 LIVE COMPARISONS PASSED');
  } finally {await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
