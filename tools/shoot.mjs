// Screenshots for the help, taken from demo companies on a local Gamma ERP, in the dark skin (Nightshift) each demo company has in use.
//   ERP_URL=http://127.0.0.1:8090 ERP_DEMO_PASSWORD=... node tools/shoot.mjs tools/shots/general.json [name-filter]
// Actions also: select [css, value or label] picks an option of a native select.
// Each shot: { "after": [actions run after the picture], "user" (or "anonymous": true), "name" (file under public/screenshots, without .png), "goto", "actions": [...], "clip" (selector), "full" (bool) }.
// Actions: {"wait": selector} {"click": selector} {"text": "button or link text"} {"fill": [selector, value]} {"menu": [group, item]}
//          {"press": key} {"reveal": text to scroll into view} {"sleep": ms} {"hover": selector} {"pick": [field label, option text]} {"on": exact text to click}
//          {"type": [field label, text]} (fills the input inside the labelled field).
// The demo password is read from the environment, never stored here. A first password is changed to it with the suffix "-help".
// Story shots (tills, shifts, rooms, repair boards, invoice runs, orders) show one moment of a demo's story, and some of them act
// (send an order, take a payment). Take them from a throwaway copy of the database set back to that moment, never from the demo database.
// A shot may also set "height" (the window height, for long pages) and runs with ERP_CLOCK for stories told on a given day.
import { chromium } from 'playwright';
import { mkdir, readFile } from 'node:fs/promises';
import path from 'node:path';

const base = process.env.ERP_URL ?? 'http://127.0.0.1:8090';
const given = process.env.ERP_DEMO_PASSWORD;
if (!given) throw new Error('Set ERP_DEMO_PASSWORD.');
const settled = `${given}-help`;
const [file, only] = process.argv.slice(2);
const shots = JSON.parse(await readFile(file, 'utf8')).filter(s => !only || s.name.includes(only));
const out = path.resolve('public/screenshots');

const browser = await chromium.launch();
const contexts = new Map();

async function signedIn(user, place) {
  if (contexts.has(user)) return contexts.get(user);
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: 'en-IE', colorScheme: 'dark' });
  // ERP_CLOCK fixes the browser's date and time, for stories told on a given day (the server's clock is not touched).
  if (process.env.ERP_CLOCK) await context.clock.install({ time: new Date(process.env.ERP_CLOCK) });
  const page = await context.newPage();
  for (const password of [settled, given]) {
    await page.goto(base + '/');
    await page.waitForURL('**/account/login**');
    await page.fill('input[name=username]', user);
    await page.fill('input[name=password]', password);
    await page.click('button[type=submit]');
    await page.waitForLoadState('networkidle');
    if (await page.locator('input[name=current]').count()) {
      await page.fill('input[name=current]', password);
      await page.fill('input[name=password]', settled);
      await page.fill('input[name=confirm]', settled);
      await page.click('button[type=submit]');
    }
    if (!page.url().includes('/account/login')) break;
  }
  await page.waitForSelector('app-shell nav.sb-scroll, app-choose-node button', { timeout: 20000 });
  if (await page.locator('app-choose-node').count()) {
    const row = place ? page.locator('app-choose-node button', { hasText: place }) : page.locator('app-choose-node button');
    await row.first().click();
    await page.waitForSelector('app-shell nav.sb-scroll');
  }
  const entry = { context, page };
  contexts.set(user, entry);
  return entry;
}

async function act(page, a) {
  if (a.wait) await page.waitForSelector(a.wait, { timeout: 20000 });
  if (a.click) await page.locator(a.click).first().click();
  if (a.text) await page.getByRole(a.role ?? 'button', { name: a.text, exact: a.exact ?? false }).first().click();
  if (a.fill) await page.locator(a.fill[0]).first().fill(a.fill[1]);
  if (a.press) await page.keyboard.press(a.press);
  if (a.select) { const sel = page.locator(a.select[0]).first(); try { await sel.selectOption({ value: a.select[1] }, { timeout: 3000 }); } catch { await sel.selectOption({ label: a.select[1] }); } }
  if (a.hover) await page.locator(a.hover).first().hover();
  if (a.reveal) await page.getByText(a.reveal, { exact: true }).first().scrollIntoViewIfNeeded(); // scroll a panel until this text shows
  if (a.menu) {
    // A full-screen till or display has no menu: go back to the home page first.
    if (!(await page.locator('app-shell nav.sb-scroll').count())) {
      await page.goto(base + '/');
      await page.waitForSelector('app-shell nav.sb-scroll', { timeout: 20000 });
    }
    // The side menu shows the current module only: click the item there, else find it with the search (Ctrl K), as a user would.
    const link = page.locator('app-shell nav.sb-scroll a.sb-item', { hasText: a.menu[1] }).first();
    if (await link.count() && await link.isVisible()) await link.click();
    else {
      await page.keyboard.press('Control+k');
      await page.locator('app-palette input, .palette input').first().fill(a.menu[1]);
      await page.waitForTimeout(600);
      const exact = page.getByRole('option', { name: a.menu[1], exact: true });
      if (await exact.count()) await exact.first().click(); else await page.keyboard.press('Enter');
    }
    // A till whose shift is closed asks for the cash in the drawer first: open the shift with the shot's float (100 by default).
    if (/point of sale/i.test(a.menu[1])) {
      const open = page.getByRole('button', { name: 'Open the shift' });
      try { await open.waitFor({ timeout: 4000 }); } catch {}
      if (await open.count()) {
        await page.locator('app-pos-open-shift input').first().fill(String(a.float ?? 100));
        await open.click();
        await page.waitForTimeout(1500);
      }
    }
  }
  if (a.pick) {
    await page.locator('ui-field', { hasText: a.pick[0] }).locator('button[role=combobox]').first().click();
    const box = page.locator('.select-panel input[type=search]');
    if (await box.count()) await box.first().fill(a.pick[1]);
    await page.locator('li[role=option]', { hasText: a.pick[1] }).first().click();
    if (await page.locator('.select-panel').count()) await page.keyboard.press('Escape');
  }
  if (a.on) await page.getByText(a.on, { exact: true }).first().click();
  if (a.type) await page.locator('ui-field', { hasText: a.type[0] }).locator('input, textarea').first().fill(a.type[1]);
  if (a.sleep) await page.waitForTimeout(a.sleep);
}

let failed = 0;
for (const shot of shots) {
  try {
    let page;
    if (shot.anonymous) { const c = await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: 'en-IE', colorScheme: 'dark' }); page = await c.newPage(); }
    else ({ page } = await signedIn(shot.user, shot.place));
    await page.setViewportSize({ width: 1440, height: shot.height ?? 900 }); // "height": a taller window for a long page
    if (shot.goto) await page.goto(base + shot.goto);
    await page.waitForLoadState('networkidle');
    for (const a of shot.actions ?? []) { await act(page, a); }
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(400);
    const target = path.join(out, `${shot.name}.png`);
    await mkdir(path.dirname(target), { recursive: true });
    if (shot.clip) await page.locator(shot.clip).first().screenshot({ path: target });
    else await page.screenshot({ path: target, fullPage: shot.full ?? false });
    for (const a of shot.after ?? []) { await act(page, a); } // e.g. close a dialog so the next shot starts clean
    console.log('ok  ', shot.name);
  } catch (e) {
    failed++;
    console.log('FAIL', shot.name, String(e.message).split('\n')[0]);
  }
}
await browser.close();
process.exit(failed ? 1 : 0);
