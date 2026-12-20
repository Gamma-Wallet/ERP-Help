// Screenshots for the help, taken from demo companies on a local Gamma ERP (deploy/docker-compose.yml of GammaERP).
//   ERP_URL=http://127.0.0.1:8090 ERP_DEMO_PASSWORD=... node tools/shoot.mjs tools/shots/general.json [name-filter]
// Actions also: select [css, value or label] picks an option of a native select.
// Each shot: { "user" (or "anonymous": true), "name" (file under public/screenshots, without .png), "goto", "actions": [...], "clip" (selector), "full" (bool) }.
// Actions: {"wait": selector} {"click": selector} {"text": "button or link text"} {"fill": [selector, value]} {"menu": [group, item]}
//          {"press": key} {"sleep": ms} {"hover": selector} {"pick": [field label, option text]} {"on": exact text to click}
//          {"type": [field label, text]} (fills the input inside the labelled field).
// The demo password is read from the environment, never stored here. A first password is changed to it with the suffix "-help".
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
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: 'en-IE', colorScheme: 'light' });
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
  await page.waitForSelector('app-shell nav.menu, app-choose-node button', { timeout: 20000 });
  if (await page.locator('app-choose-node').count()) {
    const row = place ? page.locator('app-choose-node button', { hasText: place }) : page.locator('app-choose-node button');
    await row.first().click();
    await page.waitForSelector('app-shell nav.menu');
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
  if (a.menu) {
    const link = page.locator('app-shell nav.menu a.item', { hasText: a.menu[1] }).first();
    if (!(await link.isVisible())) await page.locator('app-shell nav.menu .group-head', { hasText: a.menu[0] }).first().click();
    await link.click();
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
    if (shot.anonymous) { const c = await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: 'en-IE', colorScheme: 'light' }); page = await c.newPage(); }
    else ({ page } = await signedIn(shot.user, shot.place));
    if (shot.goto) await page.goto(base + shot.goto);
    await page.waitForLoadState('networkidle');
    for (const a of shot.actions ?? []) { await act(page, a); }
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(400);
    const target = path.join(out, `${shot.name}.png`);
    await mkdir(path.dirname(target), { recursive: true });
    if (shot.clip) await page.locator(shot.clip).first().screenshot({ path: target });
    else await page.screenshot({ path: target, fullPage: shot.full ?? false });
    console.log('ok  ', shot.name);
  } catch (e) {
    failed++;
    console.log('FAIL', shot.name, String(e.message).split('\n')[0]);
  }
}
await browser.close();
process.exit(failed ? 1 : 0);
