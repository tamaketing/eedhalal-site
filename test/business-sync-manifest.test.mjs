import assert from 'node:assert/strict';
import { readFile, writeFile } from 'node:fs/promises';
import test from 'node:test';
import {
  checkBusinessSync,
  FORBIDDEN_SCAN_SKIP_DIRS,
  plannerMinPriceWhereNameStartsWith,
  plannerPricesWhereNameStartsWith,
  tierPriceFromPlanner,
} from '../scripts/check-business-sync.mjs';
import { computeTierFloors, setsFromPlanner } from '../scripts/mealbox-tiers.mjs';

const root = new URL('../', import.meta.url);
const manifest = JSON.parse(await readFile(new URL('data/sync-manifest.json', root), 'utf8'));
const planner = JSON.parse(await readFile(new URL('data/planner-overrides.json', root), 'utf8'));
const rules = JSON.parse(await readFile(new URL('data/business-rules.json', root), 'utf8'));

test('every business fact is present in all registered files (edit ALL files on change)', async () => {
  await checkBusinessSync();
});

// The khao-mok landing pages once advertised four different numbers for the same
// dish family: 85 in prose, 90 in JSON-LD prices, 90 in the offer range and 100
// in offer names. These tests pin the guard so that cannot happen again.
// Follow the prefix registered for this catalogue snapshot: older releases use
// "ข้าวหมก", while newer sets use "Classic Halal Meal Box + ข้าวหมก...".
// Never add or rename a dish just to satisfy the test.
const KHAO_MOK_PREFIX = manifest.cataloguePrices?.find((entry) => entry.id === 'khao-mok')?.prefix;
assert.ok(typeof KHAO_MOK_PREFIX === 'string' && KHAO_MOK_PREFIX.includes('ข้าวหมก'), 'the manifest must declare the khao-mok catalogue family');
const khaoMokPrices = plannerPricesWhereNameStartsWith(planner, KHAO_MOK_PREFIX);

test('the khao-mok starting price resolves from the published catalogue', () => {
  const min = plannerMinPriceWhereNameStartsWith(planner, KHAO_MOK_PREFIX);
  assert.equal(min, Number(planner.prices[20]));
  // It must be the cheapest, taken from real data rather than restated.
  const khaoMok = Object.entries(planner.names)
    .filter(([, name]) => name.startsWith(KHAO_MOK_PREFIX))
    .map(([id]) => Number(planner.prices[id]));
  assert.equal(min, Math.min(...khaoMok));
  assert.ok(khaoMok.length >= 2, 'fixture must have more than one khao-mok dish');
});

test('the starting-price resolver refuses a prefix that matches nothing', () => {
  assert.throws(
    () => plannerMinPriceWhereNameStartsWith(planner, 'เมนูไม่มีจริง'),
    /no published dish name starts with/,
  );
});

test('the catalogue price set for a dish family is exactly what is sold', () => {
  // The owner curates this family down to the two sizes actually on sale
  // (drumstick 85, thigh 110). Keep the assertion in step with the published
  // prices so the landing pages cannot quietly quote a figure we do not sell.
  assert.deepEqual(khaoMokPrices, [planner.prices[20], planner.prices[16]].map(Number).sort((a,b)=>a-b));
  assert.throws(
    () => plannerPricesWhereNameStartsWith(planner, 'เมนูไม่มีจริง'),
    /no published dish name starts with/,
  );
});

test('both khao-mok landing pages are guarded against invented prices', async () => {
  const rule = manifest.cataloguePrices?.find((entry) => entry.id === 'khao-mok');
  assert.ok(rule, 'the khao-mok landing pages must be guarded by cataloguePrices');
  assert.equal(rule.prefix, KHAO_MOK_PREFIX);
  for (const file of ['khao-mok.html', 'en/khao-mok.html']) {
    assert.ok(rule.files.includes(file), `${file} quotes prices and must be registered`);
  }
});

// Khao mok was repeatedly sold as the premium tier (90-120 THB/head, "premium
// set") while the premium set is a different dish. A proximity regex kept
// producing false positives here: describing a premium set that *contains* khao
// mok is legitimate, and the standard price of 65 appears in the same sentence
// as any premium figure. A heuristic that cannot tell those apart is worse than
// no guard, so the four precise checks carry this instead: the
// executive-tier-price fact across every registered file, the tier floors
// agreeing with the published catalogue, the cataloguePrices rule on the
// landing pages, and the forbidden rule rejecting the old khao-mok figures.

test('every registered tier price is the catalogue floor for that tier', async () => {
  const floors = computeTierFloors(setsFromPlanner(planner)).floors;
  const classicFrom = floors.classic.priceFrom;
  const executiveFrom = floors.executive?.priceFrom ?? null;
  // The figures are never typed: they are whatever the published sets produce.
  assert.equal(tierPriceFromPlanner(planner, 'classic'), classicFrom);
  assert.equal(tierPriceFromPlanner(planner, 'executive'), executiveFrom);
  const premiumNames = Object.keys(planner.prices).filter(id => planner.tiers[id] === "executive" && !(planner.deleted || []).map(String).includes(id) && !(planner.quoteOnly || []).map(String).includes(id)).map(id => Number(planner.prices[id]));
  if (executiveFrom !== null) {
    assert.ok(premiumNames.includes(executiveFrom), 'the executive floor must be a set the catalogue sells');
    for (const price of premiumNames) {
      assert.ok(price >= executiveFrom, 'no executive set may sit below the executive floor');
    }
  }
  // No price ceiling exists anywhere: the figure follows whichever set is chosen.
  assert.equal('priceTo' in rules.services.mealBox, false, 'a tier ceiling would be invented data');
  assert.equal('premiumPriceTo' in rules.services.mealBox, false, 'a premium ceiling would be invented data');
});

test('a tier starting price is the cheapest published set of that tier', async () => {
  const summary = await checkBusinessSync();
  assert.ok(summary.cells > 0);
  // Signature is open for sale now, so its fact must resolve to a real number
  // rather than being skipped. The skip path is still exercised by the tier that
  // has no open set, so the guard keeps working when one appears.
  const signature = tierPriceFromPlanner(planner, 'signature');
  assert.ok(signature > 0, 'Signature has published sets, so it must have a starting price');
  const published = Object.keys(planner.prices)
    .filter((id) => !(planner.deleted || []).map(String).includes(String(id)))
    .filter((id) => !(planner.quoteOnly || []).map(String).includes(String(id)))
    .filter((id) => planner.tiers[id] === 'signature')
    .map((id) => Number(planner.prices[id]));
  assert.equal(signature, Math.min(...published), 'the price must be the cheapest open Signature set');
});

test('a wrong price in prose or JSON-LD is caught on either language page', async (t) => {
  const cases = [
    ['khao-mok.html', 'เริ่ม 90 บาท', 'เริ่ม 85 บาท', 'prose drifting back to the old figure'],
    ['khao-mok.html', '"price": "90.00"', '"price": "85.00"', 'a JSON-LD price that was never sold'],
    ['khao-mok.html', '"highPrice": "115"', '"highPrice": "150"', 'an offer range ceiling that was never sold'],
    ['en/khao-mok.html', 'starting at 90 THB per box', 'starting at 85 THB per box', 'English meta drifting back'],
    ['en/khao-mok.html', '115 THB / box', '150 THB / box', 'an English card price that was never sold'],
  ];

  for (const [file, from, to] of cases) {
    const url = new URL(file, root);
    const original = await readFile(url, 'utf8');
    t.after(async () => { await writeFile(url, original, 'utf8'); });
    assert.ok(original.includes(from), `fixture must contain "${from}" in ${file}`);
    await writeFile(url, original.replace(from, to), 'utf8');
    await assert.rejects(checkBusinessSync(), `${file}: ${from} -> ${to} must be caught`);
    await writeFile(url, original, 'utf8');
  }
});

test('the khao-mok starting price is a tracked fact on every page that states it', () => {
  const fact = manifest.facts.find((entry) => entry.id === 'khao-mok-starting-price');
  assert.ok(fact, 'the khao-mok starting price must be a tracked fact');
  assert.match(fact.source, /planner\.minPriceWhereNameStartsWith:/);
  for (const file of ['khao-mok.html', 'blog/khao-mok-halal-explained.html', 'faq.html']) {
    assert.ok(fact.files.includes(file), `${file} states the price and must be registered`);
  }
  // Plus a forbidden rule, because a page may repeat the figure many times and
  // the positive check only proves the right value appears somewhere.
  const rule = manifest.forbidden.find((entry) => entry.id === 'stale-khao-mok-starting-price');
  assert.ok(rule, 'a forbidden rule must block the stale figures');
  assert.ok(rule.pattern.includes('{{planner.minPriceWhereNameStartsWith:' + KHAO_MOK_PREFIX + '}}'), 'the rule must resolve the current catalogue minimum');
});

test('generated snapshots and the owner\'s private draft are not scanned for drift', async () => {
  // artifacts/ keeps the numbers it captured on purpose, and demo/ is the
  // owner's private draft. Neither is content anyone edits to satisfy this
  // check, so a forbidden string in them must not be reported as drift.
  assert.ok(FORBIDDEN_SCAN_SKIP_DIRS.has('artifacts'));
  assert.ok(FORBIDDEN_SCAN_SKIP_DIRS.has('demo'));
  assert.ok(FORBIDDEN_SCAN_SKIP_DIRS.has('tmp'));
  const summary = await checkBusinessSync();
  assert.ok(summary.scanned > 0);
  assert.ok(summary.cataloguePages >= 2);
});
