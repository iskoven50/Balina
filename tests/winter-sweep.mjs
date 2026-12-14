import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
let script=html.match(/<script>([\s\S]*?)<\/script>/)[1].replace(/try\{ init\(\); \}catch\(e\)\{[\s\S]*?\n\}/,'');
const elements=new Map(),storage=new Map();
const el=id=>({id,addEventListener(){},value:'',textContent:'',innerHTML:'',style:{},classList:{add(){},remove(){}},querySelector(){return null}});
const document={getElementById(id){if(!elements.has(id))elements.set(id,el(id));return elements.get(id)},querySelector(){return null},addEventListener(){},createElement(){return el('created')}};
const context={console,document,localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,String(v)),removeItem:k=>storage.delete(k)},location:{hash:'',reload(){}},window:{addEventListener(){}},alert(){},confirm(){return true},prompt(){return null},fetch:async()=>{throw Error('no live fetch')},URL,URLSearchParams,Blob,FileReader:class{}};
vm.createContext(context);vm.runInContext(script,context);vm.runInContext('migrateV920();migrateV921();migrateV964()',context);
let cases=0,unmatched=[],counts={};
for(const nightTemp of [-6,-3,0,3,6])for(const dayTemp of [0,3,6,9])for(const wet of [false,true])for(const windy of [false,true]){
  context.spec={nightTemp,dayTemp,wet,windy};
  const result=vm.runInContext(`(()=>{const s=getState();Object.assign(s,{regime:'winter',shelter:'none',bcs:'under',coat:'normal',coatSeason:'transition',rainSensitivity:'sensitive',coldSensitivity:'sensitive',windSensitivity:'sensitive',clipType:'unclipped',stableClimate:'balina',rugInBox:'same',horseWetness:'dry',extraChange:'no'});setState(s);const base=new Date('2026-11-23T12:00:00');const rows=Array.from({length:24},(_,i)=>{const d=new Date(base.getTime()+i*3600000),h=d.getHours(),night=h>=18||h<8;return {date:d,temp:night?spec.nightTemp:spec.dayTemp,feels:(night?spec.nightTemp:spec.dayTemp)-(spec.windy?4:1),rh:night?90:70,dew:(night?spec.nightTemp:spec.dayTemp)-2,p:spec.wet&&!night?0.7:0,rain:spec.wet&&!night?0.7:0,snow:0,code:0,wind:spec.windy?9:2,gust:spec.windy?15:4,rad:0,cloud:95}});analyseWeatherCore(rows,{start:base,end:new Date(base.getTime()+24*3600000)},'test',null);return {need:document.getElementById('optimalNeed').textContent,rec:document.getElementById('recommendation').textContent,reason:document.getElementById('reason').textContent}})()`,context);
  assert.ok(result.need && result.rec && !/undefined|NaN/.test(JSON.stringify(result)),JSON.stringify({spec:context.spec,result}));
  const g=Number(result.need.match(/(?:^|\D)(400|250|200|150|100|50)\s*g/)?.[1]||0);
  counts[g]=(counts[g]||0)+1;
  if(result.rec.includes('Ingen konkret anbefaling'))unmatched.push({nightTemp,dayTemp,wet,windy,need:result.need,reason:result.reason});
  if(g===250)assert.ok(!/400 g/.test(result.rec),'250 g must not auto-upgrade to 400 g');
  cases++;
}
console.log(JSON.stringify({cases,needs:counts,unmatched:unmatched.length,samples:unmatched.slice(0,6)},null,2));

// A cool, exposed turnout still needs protection when the night falls outside the colder bracket.
const exposedTurnoutCases = [
  { name: 'Seks timers blæst på samme foldtur', startHour: 8, windyHours: 6 },
  { name: 'Tre timers blæst pr. foldtur', startHour: 8, windyHours: 3 },
  { name: 'Blæst kun i bokstimerne', startHour: 18, windyHours: 0 },
];
for (const scenario of exposedTurnoutCases) {
  context.scenario = scenario;
  const result = vm.runInContext(`(() => {
    setState({...getState(), regime:'winter', shelter:'none', bcs:'under', bcsScore:4.75,
      coat:'normal', coatSeason:'winter', rainSensitivity:'very_sensitive',
      coldSensitivity:'sensitive', windSensitivity:'sensitive', rugInBox:'same'});
    const start = new Date(2026, 10, 28, scenario.startHour);
    const end = new Date(2026, 10, 29, 15);
    const rows = [];
    for (let date = start; date < end; date = new Date(+date + 3600000)) {
      const hour = date.getHours();
      const fold = hour >= 8 && hour < 18;
      const windy = fold ? hour < 8 + scenario.windyHours : true;
      rows.push({date, temp:fold ? 4 : 3, feels:windy ? -2 : 3, rh:75, dew:0,
        p:0, rain:0, snow:0, code:0, wind:windy ? 7.3 : 2, gust:windy ? 13.4 : 4, rad:0});
    }
    analyseWeatherCore(rows, {start,end}, 'test', null);
    return {need:document.getElementById('optimalNeed').textContent,
      choice:document.getElementById('recommendation').textContent};
  })()`, context);
  assert.match(result.need, /^Behold 300 g, hvis/, scenario.name);
  if (scenario.windyHours === 6) assert.match(result.choice, /200 g liner · med hals/);
}

const comfortCases = [
  ...['cold','comfortable'].map(comfort=>({comfort,rugId:'bravo400',dry:'dry',ageHours:1,dayTemp:-4,nightTemp:-8,linerGrams:0,expected:'reserve'})),
  ...['long','repeat','brief','thaw'].map(frost=>({frost,comfort:'cool',dry:'dry',ageHours:1,dayTemp:frost==='thaw'?6:-2,nightTemp:frost==='thaw'?4:-2,linerGrams:200,expected:'check'})),
  ...['cold','cool'].map(comfort=>({comfort,dry:'dry',ageHours:1,dayTemp:6,linerGrams:200,expected:'check'})),
  {comfort:'cool',dry:'dry',ageHours:1,dayTemp:10,linerGrams:200,expected:0},
  { comfort:'comfortable', dry:'dry', ageHours:1, dayTemp:6, linerGrams:200, expected:300 },
  { comfort:'warm', dry:'dry', ageHours:1, dayTemp:6, linerGrams:200, expected:200 },
  { comfort:'comfortable', dry:'damp', ageHours:1, dayTemp:6, linerGrams:200, expected:200 },
  { comfort:'comfortable', dry:'dry', ageHours:49, dayTemp:6, linerGrams:200, expected:'conditional' },
  { comfort:'comfortable', dry:'dry', ageHours:1, dayTemp:10, linerGrams:200, expected:0 },
  { comfort:'comfortable', dry:'dry', ageHours:1, dayTemp:6, expected:200 },
  { noHistory:true, ageHours:1, dayTemp:6, expected:'conditional' },
  { noHistory:true, ageHours:1, dayTemp:6, nightTemp:6, expected:200 },
  { noHistory:true, ageHours:1, dayTemp:6, bcsScore:5, expected:200 },
  { noHistory:true, ageHours:1, dayTemp:6, rain:true, expected:'conditional' },
  { noHistory:true, ageHours:1, dayTemp:4, nightTemp:0, screenshot:true, expected:'conditional' },
  { noHistory:true, noLiner:true, ageHours:1, dayTemp:6, expected:null },
];
for (const scenario of comfortCases) {
  context.scenario = scenario;
  const recommendation = vm.runInContext(`(() => {
    const start = scenario.screenshot ? new Date(2026, 11, 3, 23) : new Date(2026, 11, 3, 7);
    const end = new Date(2026, 11, 4, 15);
    const observedAt = +start - scenario.ageHours * 3600000;
    setState({...getState(), regime:'winter', bcsScore:scenario.bcsScore??4.75, rugObservations:scenario.noHistory?[]:[
      {rugId:'ameco100', linerGrams:200, comfort:'comfortable', dry:'dry', observedAt:observedAt-1},
      {rugId:'ameco100', observedAt, ...scenario}
    ]});
    if(scenario.noLiner) setState({...getState(), linerInventory:getLinerInventory().map(liner=>({...liner,owned:false}))});
    const rows = [];
    for (let date=start; date<end; date=new Date(+date+3600000)) {
      const hour=date.getHours();
      const fold=hour>=8&&hour<18;
      const rain=scenario.screenshot ? (fold&&hour<14 ? 0.65 : 0) : (fold&&scenario.rain ? 0.1 : 0);
      rows.push({date, temp:fold?scenario.dayTemp:(scenario.nightTemp??3), feels:3, rh:75, dew:0,
        p:rain, rain, snow:0, code:0, wind:scenario.screenshot&&fold?6:3, gust:scenario.screenshot&&fold?11:6, rad:0});
    }
    if(scenario.frost)for(let i=1;i<=48;i++)rows.unshift({...rows[0],date:new Date(+start-i*3600000),temp:scenario.frost==="repeat"?-2:i<=(scenario.frost==="brief"?1:6)?-7:2});
    analyseWeatherCore(rows,{start,end},'test',null);
    return {choice:(document.getElementById('quickChoice').hidden?'':document.getElementById('quickChoice').textContent+' ')+document.getElementById('recommendation').textContent,
      note:document.getElementById('blanketChangeCheck').textContent};
  })()`,context);
  const expected=scenario.expected;
  if(expected==='reserve'){
    assert.match(recommendation.note,/temperaturen i boksen/);
    assert.equal(recommendation.note.includes('500 g'),scenario.comfort==='cold');
    if(scenario.comfort==='cold')assert.match(recommendation.choice,/vurder Balina nu/);
    continue;
  }
  if(scenario.frost)assert.equal(recommendation.note.includes("Bravo 400 g"),["long","repeat"].includes(scenario.frost),scenario.frost+JSON.stringify(recommendation));
  assert.match(recommendation.choice, expected==='check'?/^Tjek Balina før skift.*AmECO 100 g.*200 g liner · med hals/:
    expected===null?/Ingen konkret anbefaling/:
    expected==='conditional'?/^Behold 300 g, hvis hun er lun og tør.*AmECO.*200 g liner/:
    expected===300?/^Behold 300 g.*AmECO.*200 g liner · med hals/:
    expected===0?/^Intet dækken$/:/100 g liner/, JSON.stringify(scenario));
  if(expected==='conditional')assert.match(recommendation.note,/100 g liner.*200 g i alt/);
  if(scenario.rain)assert.match(recommendation.choice,/med hals/);
}
