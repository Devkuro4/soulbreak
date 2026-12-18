const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert');
const dir=path.join(__dirname,'..'),html=fs.readFileSync(path.join(dir,'index.html'),'utf8');
const engine=html.match(/<script>([\s\S]*?)<\/script>/)[1];
let bridge=fs.readFileSync(path.join(dir,'anime-adventure.js'),'utf8');
// Inject test inspection ONLY in this test VM, not shipped gameplay code.
bridge=bridge.replace(/\}\)\(\);\s*$/,"window.testWorld={get a(){return a},get hero(){return hero},get points(){return points},get pending(){return pending},get screen(){return screen},allowed,interact,visit:key=>{if(!points.some(n=>n.key===key)){const z=Object.values(AREAS).find(z=>z.entities.some(n=>n.key===key));resetArea(z.id,...z.spawn)}interact(points.find(n=>n.key===key))},move,draw,serviceAt:i=>serviceActions[i]?.(),qstate,questDefs,closeService,inventory};})();");
const els=new Map(),events={},store={},timers=[];
const ctx=new Proxy({measureText:s=>({width:String(s).length*8}),createLinearGradient:()=>({addColorStop(){}}),createRadialGradient:()=>({addColorStop(){}})},{get(o,k){return k in o?o[k]:()=>{}},set(o,k,v){o[k]=v;return true}});
function node(id){return {id,hidden:id==='arena'||id==='panel',style:{},classList:{add(){},remove(){},toggle(){},contains(){return false}},dataset:{},isConnected:true,append(){},appendChild(){},querySelector:s=>element(id+s),querySelectorAll:()=>[],getContext:()=>ctx,setAttribute(){},setPointerCapture(){},getBoundingClientRect(){return {width:1280,height:720,left:0,top:0}}}}
function element(id){if(!els.has(id))els.set(id,node(id));return els.get(id)}
const document={addEventListener(){},body:element('body'),head:element('head'),getElementById:element,querySelector:s=>element(s.startsWith('#')?s.slice(1):s),querySelectorAll:()=>[element('nav button')],createElement:tag=>node(tag)};
const env={document,window:null,location:{search:''},navigator:{getGamepads:()=>[]},localStorage:{getItem:k=>store[k]||null,setItem:(k,v)=>store[k]=v},Image:class{constructor(){this.complete=true;this.naturalWidth=1280;this.naturalHeight=720}},Audio:class{play(){return Promise.resolve()}addEventListener(){}},URLSearchParams,Map,Set,Math,Date,console,performance:{now:()=>1000},requestAnimationFrame:()=>1,cancelAnimationFrame(){},setTimeout:(f)=>{timers.push(f);return timers.length},clearTimeout(){},setInterval(){},clearInterval(){},addEventListener:(k,f)=>{(events[k]??=[]).push(f)},alert(){},confirm(){return true}};
env.window=env;env.SOULBREAK_WORLD_CONFIG=require('../world-config.js');vm.createContext(env);const run=s=>vm.runInContext(s,env);run(engine);run(bridge);
function flush(){while(timers.length)timers.shift()()}
run('adventure()');assert.equal(run('testWorld.screen'),true);
for(const p of run('testWorld.points'))assert(run('testWorld.allowed('+p.x+','+p.y+')'),p.label+' not on walkable path');
run('testWorld.draw(1016)');assert.equal(element('arena').hidden,true);
const keyEvent=k=>({key:k,preventDefault(){},stopImmediatePropagation(){},repeat:false});
const x0=run('testWorld.hero.x');events.keydown.at(-1)(keyEvent('ArrowRight'));run('testWorld.move(.05)');events.keyup.at(-1)(keyEvent('ArrowRight'));assert(run('testWorld.hero.x')>x0);
assert(!run('testWorld.allowed(20,20)'));
run('testWorld.interact(testWorld.points[0])');assert.equal(run('testWorld.a.talked'),true);element('awConfirm').onclick();element('awConfirm').onclick();
function visit(key){run('testWorld.visit('+JSON.stringify(key)+')')}
function action(idx){run('testWorld.serviceAt('+idx+')')}
function close(){run('testWorld.closeService()')}
function fight(key){visit(key);element('awConfirm').onclick();flush();}
function win(){run('for(let i=0;i<3&&mode==="fight";i++){b.hp=0;resolveBattle()}advanceBattle()');flush();}
function lose(){run('p.hp=0;resolveBattle();advanceBattle()');flush();}
visit('guild');action(0);action(1);assert.equal(run('testWorld.a.quests.cleanse'),'active');assert.equal(run('testWorld.a.quests.satchel'),'active');close();
visit('cache');assert(run('testWorld.a.cache'));assert.equal(run('testWorld.a.ore'),1);
visit('guild');action(1);assert.equal(run('testWorld.a.quests.satchel'),'claimed');assert.equal(run('save.credits'),35);assert.equal(run('testWorld.a.reputation'),1);action(1);assert.equal(run('save.credits'),35);close();
visit('smith');action(0);assert.equal(run('testWorld.a.weapon'),1);assert.equal(run('save.credits'),10);close();
visit('inn');action(2);assert.equal(run('testWorld.a.rations'),1);action(2);assert.equal(run('testWorld.a.rations'),1);action(4);assert(run('testWorld.a.guide'));close();
visit('dojo');action(0);flush();assert.equal(run('testWorld.pending.key'),'practice');win();assert(run('testWorld.a.trained'));assert.equal(run('testWorld.a.vigor'),100);
visit('guardian');assert.equal(element('awSpeaker').textContent,'SEALED GUARDIAN');element('awConfirm').onclick();
visit('slime');assert.equal(element('arena').hidden,true);assert.equal(element('awConfirm').textContent,'Fight →');element('awCancel').onclick();assert.equal(run('testWorld.pending'),null);
const before=run('JSON.stringify([testWorld.hero.x,testWorld.hero.y])');fight('slime');
assert.equal(run('gameMode'),'animeAdventure');assert.equal(element('arena').hidden,false);assert.equal(run('testWorld.screen'),false);assert.equal(run('b.id'),2);
assert(run('p.power>makeFighter(p.id,0).power'));assert(run('p.maxHp>makeFighter(p.id,0).maxHp'));assert.equal(run('p.energy'),25);
win();assert(run('testWorld.a.cleared.includes("slime")'));assert(run('testWorld.screen'));assert.equal(run('JSON.stringify([testWorld.hero.x,testWorld.hero.y])'),before);
fight('scout');lose();assert(!run('testWorld.a.cleared.includes("scout")'));assert.equal(run('testWorld.a.vigor'),35);
visit('inn');action(1);assert.equal(run('testWorld.a.vigor'),75);close();run('testWorld.inventory()');action(4);assert.equal(run('testWorld.a.vigor'),100);assert.equal(run('testWorld.a.rations'),0);close();
visit('market');action(0);assert.equal(run('testWorld.a.tonics'),1);close();
fight('scout');assert.equal(run('testWorld.a.tonics'),0);assert.equal(run('p.energy'),50);win();
visit('guild');action(0);assert.equal(run('testWorld.a.quests.cleanse'),'claimed');action(2);assert.equal(run('testWorld.a.quests.oath'),'active');close();
fight('guardian');assert.equal(run('b.id'),18);win();assert(run('testWorld.a.completed'));assert(run('save.owned.includes(18)'));
visit('guild');action(2);action(3);assert.equal(run('testWorld.a.quests.frontier'),'active');close();
visit('shrine');action(1);assert.equal(run('testWorld.a.oath'),'Veil');close();
visit('gate');action(0);element('awConfirm').onclick();flush();assert.equal(run('b.id'),4);run('p.energy=80;awaken(p)');assert.equal(run('p.form'),'PHANTOM');assert(run('p.ward>=300'));win();
visit('guild');action(3);assert.equal(run('testWorld.a.quests.frontier'),'claimed');assert.equal(run('testWorld.a.reputation'),4);close();
run('testWorld.a.time=20*60');visit('smith');assert(element('awServiceRows').innerHTML.includes('Wait until morning'));action(0);assert.equal(run('Math.floor(testWorld.a.time%1440)'),480);close();
assert(run('save.animeAdventure.completed'));assert.equal(run('save.animeAdventure.weapon'),1);
console.log('PASS: engine + map, movement and bounds, NPC dialogue, quest accept/claim and idempotence, ore/gear, daily ration, guide, training, arena gating/transition, gear/guide battle stats, victory/defeat/return position, vigor recovery, consumables, shrine awakening, frontier, shop hours, persisted progress.');

require("./phase0.cjs");
require("./phase1.cjs");
require("./phase2.cjs");
require("./phase3.cjs");
require("./phase4.cjs");
require("./phase5.cjs");
require("./phase6.cjs");
require("./phase7.cjs");
require("./maps.cjs");
require("./camera-follow.cjs");
