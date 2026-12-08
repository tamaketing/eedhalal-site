import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { renderCorporateSales } from '../scripts/corporate-sales-content.mjs';
import { setsFromPlanner, sideItemsFromPlanner, tierContext } from '../scripts/mealbox-tiers.mjs';

const read = p => readFileSync(new URL('../' + p, import.meta.url), 'utf8').replaceAll('\r\n','\n');
const rules = JSON.parse(read('data/business-rules.json'));
const planner = JSON.parse(read('data/planner-overrides.json'));
const { floors } = tierContext(rules, setsFromPlanner(planner), sideItemsFromPlanner(planner));
for (const en of [false,true]) {
  const prefix=en?'en/':'';
  test(prefix+'corporate page leads with truthful sales facts, direct menu and quote choices', () => {
    const html=read(prefix+'corporate.html');
    const block=renderCorporateSales(rules,floors,en);
    assert.ok(html.includes(block),'generated content remains in sync');
    const hero=block.split('</section>')[0];
    assert.ok(hero.includes(en?'Minimum '+rules.services.mealBox.minimumOrder+' boxes':'ขั้นต่ำ '+rules.services.mealBox.minimumOrder+' กล่อง'));
    assert.ok(hero.indexOf('href="popular-menu.html"')<hero.indexOf('<img'));
    assert.ok(hero.indexOf('href="catering-brief.html?service=mealBox"')<hero.indexOf('<img'));
    for(const id of ['classic','signature','executive']) {
      const price=floors[id].priceFrom.toLocaleString('en-US');
      const anchor=(en?'tier-':'pm-tier-group-')+id;
      assert.ok(block.includes('data-corporate-tier="'+id+'"'));
      assert.ok(block.includes(en?'From THB '+price+'/box':'เริ่ม '+price+' บาท/กล่อง'));
      assert.ok(block.includes('href="popular-menu.html#'+anchor+'"'));
      assert.ok(read(prefix+'popular-menu.html').includes('id="'+anchor+'"'));
    }
    assert.ok(html.includes('href="reviews.html"')&&html.includes('class="client-logos"'));
    assert.ok(html.includes('href="sports-team-catering.html"'));
    assert.doesNotMatch(html,/ฮาลาลโดย CICOT|เบิกได้ทันที|ใช้แนบในองค์กรได้ทันที|ถ้าสั่งน้อยกว่า 10 กล่อง|Certified Halal|Procurement can claim immediately|ready to attach for corporate use|for fewer boxes/i);
  });
}
