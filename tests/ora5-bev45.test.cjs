const assert=require('node:assert/strict');
const fs=require('node:fs');
const test=require('node:test');
const html=fs.readFileSync(new URL('../index.html','file://'+__filename),'utf8');
const models=JSON.parse(html.match(/^const MODELS = (.*);$/m)[1]);
function model(name){const result=models.find(x=>x.name===name);assert.ok(result,name);return result;}
test('ORA 5 usa autonomia Inmetro e situação comercial da versão correta',()=>{
 const bev45=model('GWM Ora 5 BEV45');
 const bev58=model('GWM Ora 5 BEV58');
 assert.equal(bev45.battery,45.3);
 assert.equal(bev45.range,293);
 assert.equal(bev45.price,149990);
 assert.equal(bev45.availability,'active');
 assert.match(bev45.reference,/07\/12\/2026/);
 assert.match(bev45.specSources.range,/^https:\/\/www\.gwmmotors\.com\.br\//);
 assert.equal(bev58.range,349);
});
