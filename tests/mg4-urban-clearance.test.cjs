const assert = require('node:assert/strict');
const fs = require('node:fs');
const test = require('node:test');
const html = fs.readFileSync(new URL('../index.html','file://'+__filename),'utf8');
const models = JSON.parse(html.match(/^const MODELS = (.*);$/m)[1]);
const ficha = 'https://www.mgmotoroficial.com.br/pdfs/mg4-urban-ficha-tecnica-18122026.pdf';
test('MG4 Urban: ficha atual, vão livre declarado e dados preservados nas três versões', () => {
 const trims = [['MG4 Urban Comfort 43',299,577,42.8],['MG4 Urban Luxury 43',299,577,42.8],['MG4 Urban Luxury 54',358,568,53.9]];
 for (const [name,range,trunk,battery] of trims) {
  const model = models.find(m=>m.name===name);
  assert.ok(model,name);
  assert.equal(model.source,ficha);
  assert.equal(model.specSources.groundClearance,ficha+'#page=1');
  assert.match(model.note,/140 mm \(14 cm\)/);
  assert.match(model.note,/117 mm/);
  assert.match(model.note,/Condição de carga não especificada/);
  assert.equal(model.range,range);
  assert.equal(model.trunkNum,trunk);
  assert.equal(model.battery,battery);
 }
 assert.ok(html.includes("const mgCharge='"+ficha+"#page=1';"));
});
