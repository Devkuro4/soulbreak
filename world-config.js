/* SOULBREAK Phase 1: authors work in tile-local coordinates; runtime uses world coordinates.
 * No engine dependencies. Node tools/test harness import this same data. */
(function(root,factory){const data=factory();if(typeof module==='object'&&module.exports)module.exports=data;else root.SOULBREAK_WORLD_CONFIG=data})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
const tileW=1280,tileH=720,cx=1280,cy=720;
const offsetPoly=(poly,x=cx,y=cy)=>poly.map(p=>[p[0]+x,p[1]+y]);
const rect=(x,y,w,h)=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h]];
// One continuous atlas; all geometry is authored in source-art coordinates.
const havenRegions=[];
// Painted outskirts road centerlines, authored against the continuous 1672x941 atlas.
const atlasPoint=([x,y])=>[x*3840/1672,y*2160/941];
function atlasRoad(key,path,radius,slow=false){
 for(let i=0;i<path.length;i++){
  const a=path[i];
  havenRegions.push({key,slow,poly:Array.from({length:12},(_,j)=>atlasPoint([a[0]+Math.cos(j*Math.PI/6)*radius,a[1]+Math.sin(j*Math.PI/6)*radius]))});
  if(i===0)continue;const b=path[i-1],dx=a[0]-b[0],dy=a[1]-b[1],d=Math.hypot(dx,dy),nx=-dy/d*radius,ny=dx/d*radius;
  havenRegions.push({key,slow,poly:[[b[0]+nx,b[1]+ny],[a[0]+nx,a[1]+ny],[a[0]-nx,a[1]-ny],[b[0]-nx,b[1]-ny]].map(atlasPoint)});
 }
}
atlasRoad('West market way',[[557,474],[520,474],[480,451],[420,440],[360,435],[316,424],[280,461],[215,501],[174,540],[200,581],[225,588]],18);
atlasRoad('Northern cottage lane',[[316,424],[330,365],[305,329],[303,285],[320,241],[359,207],[407,173],[460,156],[556,136],[646,119],[715,91],[765,91]],14);
atlasRoad('East orchard road',[[1114,487],[1180,480],[1250,480],[1335,480],[1397,454],[1402,419],[1367,389],[1357,347],[1376,316],[1361,278],[1387,249],[1437,209],[1500,158],[1450,119],[1400,112]],20);
atlasRoad('South garden path',[[657,627],[661,663],[651,704],[587,716],[520,729],[450,755],[381,766],[315,744],[253,766],[172,804],[83,848]],17);
atlasRoad('Southern orchard loop',[[651,704],[707,717],[746,772],[801,826],[884,866],[991,889],[1096,886],[1198,860],[1298,805],[1397,741],[1475,698],[1523,651],[1538,618],[1511,589],[1475,563],[1452,525],[1414,480],[1397,454]],17);
// Central plaza and the real building approaches in the atlas.
havenRegions.push({key:'main plaza',poly:[[500,437],[556,411],[625,403],[710,388],[800,398],[870,394],[980,399],[1080,376],[1160,364],[1190,411],[1180,451],[1235,478],[1150,514],[1100,555],[1020,591],[970,620],[900,645],[760,667],[654,665],[580,650],[530,606],[510,553]].map(atlasPoint)});
atlasRoad('forge stairs',[[704,403],[688,383],[680,358],[673,340]],13,true);
atlasRoad('market doorstep',[[590,429],[590,404]],11);
atlasRoad('guild approach',[[1045,406],[1070,390],[1088,371]],14);
atlasRoad('shrine stairs',[[1160,405],[1197,382],[1236,367],[1250,347]],13,true);
atlasRoad('mill doorstep',[[450,755],[430,729],[410,703]],13);
atlasRoad('dojo doorstep',[[1320,791],[1310,767],[1322,752]],13);
atlasRoad('east exit',[[1137,464],[1200,485],[1270,489],[1350,481],[1397,454]],18);
atlasRoad('south plaza link',[[650,617],[657,650],[651,704]],19);
const centralBlocked=[{key:'well base',poly:[[814,352],[855,352],[862,372],[850,386],[818,385],[808,372]].map(atlasPoint)}];
// Reanchor NPC interactions to the artwork, retaining keys, dialogue and quest IDs.
const placements={
 elder:[795,443],cache:[610,608],market:[590,404],guild:[1088,371],smith:[704,403],
 inn:[410,703],dojo:[1322,752],shrine:[1250,347],gate:[1350,481],upper:[673,340],
 well:[837,401],cherry:[962,400],lantern:[1477,695],flower:[720,453],
 courier:[1000,467],farmer:[690,585],scholar:[880,435],havelEvening:[420,718]
};
const patrols={flower:[[720,453],[760,481],[710,518],[650,472]],courier:[[1000,467],[1090,435],[1110,492],[1000,530]],farmer:[[690,585],[765,601],[745,625],[650,610]],scholar:[[880,435],[940,451],[925,493],[860,490]]};
const asWorld=n=>{
 const [x,y]=placements[n.key]?atlasPoint(placements[n.key]):[n.x+cx,n.y+cy];
 const route=patrols[n.key]?.map(atlasPoint);
 return {...n,x,y,...(n.door?{door:[x,y]}:{}),...(route?{route}:{}),...(n.restoredRoute?{restoredRoute:route}: {})};
};
const npc=(name)=>'assets/haven-npc-'+name+'.png',ambient=name=>'assets/haven-ambient-'+name+'.png';
const havenEntities=[
 {key:'elder',type:'npc',label:'Elder Soren',x:625,y:286,door:[625,249],url:'assets/haven-elder.png',h:90,radius:75},
 {key:'slime',type:'enemy',label:'Hollow Slime',x:490,y:465,id:2,h:57},
 {key:'scout',type:'enemy',label:'Corrupted Scout',x:890,y:445,id:3,h:84},
 {key:'cache',type:'cache',label:'Lost satchel',x:385,y:585,h:30},
 {key:'guardian',type:'enemy',label:'Stonebound Warden',x:1095,y:276,id:18,h:110},
 {key:'market',type:'shop',label:'Market stall',x:280,y:300,door:[278,257],url:ambient('herbalist'),h:76,radius:76},
 {key:'guild',type:'service',label:'Adventurers’ Guild',x:997,y:224,door:[984,190],url:npc('guild'),h:78,icon:'◇',radius:75},
 {key:'smith',type:'service',label:'Blacksmith',x:685,y:190,door:[680,174],url:npc('smith'),h:82,icon:'⚒',radius:74},
 {key:'inn',type:'service',label:'Lantern Inn',x:166,y:599,door:[116,625],url:npc('inn'),h:84,icon:'⌂',radius:72},
 {key:'dojo',type:'service',label:'Training dojo',x:1100,y:505,door:[1150,552],url:npc('guard'),h:91,icon:'⚔',radius:76},
 {key:'shrine',type:'service',label:'Soul shrine',x:1195,y:207,door:[1191,176],h:42,icon:'✦',radius:64},
 {key:'gate',type:'service',label:'Eastern gate',x:1240,y:395,door:[1275,385],h:42,icon:'→',radius:66},
 {key:'upper',type:'portal',label:'Upper terrace',x:361,y:108,h:38,icon:'↑',radius:65},
 {key:'well',type:'object',label:'Village well',x:560,y:272,h:30,icon:'◈'},
 {key:'cherry',type:'object',label:'Cherry tree',x:790,y:295,h:30,icon:'✿'},
 {key:'lantern',type:'object',label:'Lantern',x:1055,y:518,h:30,icon:'✦'},
 {key:'flower',type:'ambient',label:'Mara',x:355,y:350,url:ambient('flower'),h:82,route:[[355,350],[420,370],[380,411],[310,392]],restoredRoute:[[355,350],[425,410],[565,385],[625,327],[530,335]],line:'The cherry blossoms always return, even after a dark winter.'},
 {key:'courier',type:'ambient',label:'Tobin',x:865,y:365,url:ambient('courier'),h:79,route:[[820,365],[930,350],[1000,282],[935,326],[850,420]],line:'Lyra keeps the Guild ledger. The terrace notice board is up the western stairs.'},
 {key:'farmer',type:'ambient',label:'Orin',x:600,y:565,url:ambient('farmer'),h:83,route:[[580,550],[680,570],[760,535],[660,520]],line:'Havel keeps our farming tools sharp. I leave a trinket at the well now and then.'},
 {key:'scholar',type:'ambient',label:'Iven',x:730,y:320,url:ambient('scholar'),h:80,route:[[720,310],[770,325],[850,310],[780,345]],line:'The Warden once protected Haven. Corruption twists a soul, but it cannot create one.'},
 {key:'havelEvening',type:'ambient',label:'Havel',x:215,y:548,url:npc('smith'),h:80,when:'night',line:'The forge is closed for tonight. I am heading to the inn.'}
].map(asWorld);
// Landmarks invite players to explore the finished roads and preserve the original plaza services.
const districtLandmarks=[
 ['millLookout','Riverside market',200,581,'The waterwheel keeps the western workshops running.'],
 ['northHomes','Cottage lane',460,156,'Quiet cottages mark the edge of the crowded town.'],
 ['northLookout','Northern overlook',715,91,'The valley beyond Haven hints at the scale of the sealed world.'],
 ['orchard','Eastern orchard',1400,112,'Blossom trees mark the long road toward the outer ward.'],
 ['eastRoad','Orchard junction',1397,454,'The trail leads north to the cottages or south to the gardens.'],
 ['bridge','Mill bridge',253,766,'Stone arches carry the road over the river.'],
 ['garden','Southern gardens',884,866,'Travelers tend herbs here between expeditions.'],
 ['southLane','South orchard trail',1397,741,'A winding path connects the southern and eastern districts.']
];
for(const [key,label,x,y,line] of districtLandmarks){const [wx,wy]=atlasPoint([x,y]);havenEntities.push({key,label,type:'object',x:wx,y:wy,h:28,icon:'◇',radius:60,line})}
// Exact foreground pieces cut from the identical decoded atlas tiles.
function foregroundPiece(key,foot,outline){
 const world=outline.map(atlasPoint).map(p=>p.map(Math.round));
 const x=Math.min(...world.map(p=>p[0])),y=Math.min(...world.map(p=>p[1]));
 return {key,x,y,depth:atlasPoint([0,foot])[1],poly:world.map(p=>[p[0]-x,p[1]-y]),path:'assets/areas/haven/fg-atlas-'+key+'.png'};
}
const foreground=[
 foregroundPiece('well',386,[[798,326],[820,309],[872,307],[896,322],[890,344],[864,347],[862,377],[849,387],[819,387],[809,375],[810,345]]),
 foregroundPiece('mill-fence',710,[[522,601],[550,616],[582,635],[604,644],[606,668],[594,671],[567,649],[539,636],[519,627]]),
 foregroundPiece('orchard-fence',495,[[1194,423],[1228,435],[1264,450],[1304,454],[1346,445],[1380,436],[1382,458],[1351,478],[1309,486],[1260,483],[1220,468],[1194,452]]),
 foregroundPiece('dojo-eave',745,[[1112,608],[1145,562],[1194,537],[1230,515],[1273,531],[1325,514],[1398,583],[1423,619],[1379,641],[1324,641],[1277,660],[1227,653],[1178,649],[1134,650]]),
 foregroundPiece('garden-arch',800,[[712,798],[711,733],[728,710],[760,703],[793,719],[809,755],[812,798],[793,798],[791,750],[774,729],[748,724],[730,745],[729,798]])
];
const terraceRegions=[
 {key:'terrace plaza',poly:[[45,400],[120,340],[295,320],[395,272],[620,252],[894,251],[930,275],[1020,315],[1248,363],[1279,411],[1279,444],[1160,481],[990,523],[894,548],[758,570],[522,570],[420,533],[240,504],[64,448]]},
 {key:'lower stairs',slow:true,poly:[[470,542],[845,542],[900,719],[430,719]]},
 {key:'upper steps',slow:true,poly:[[310,129],[385,129],[440,192],[484,276],[389,300],[346,235]]},
 {key:'forge porch',poly:[[154,315],[264,298],[342,315],[344,382],[163,397]]},
 {key:'dojo entrance',poly:[[882,247],[927,241],[961,267],[996,320],[900,322]]}
];
const terracePoints=[
 {key:'lower',type:'portal',label:'Village plaza',x:640,y:655,h:38,icon:'↓',radius:65},
 {key:'board',type:'object',label:'Contract board',x:731,y:275,h:35,icon:'▤',radius:72},
 {key:'terraceSmith',type:'service',service:'smith',label:'Forge workshop',x:213,y:354,door:[197,310],url:npc('smith'),h:82,icon:'⚒'},
 {key:'terraceDojo',type:'service',service:'dojo',label:'Training courtyard',x:919,y:285,door:[923,255],url:npc('guard'),h:90,icon:'⚔'},
 {key:'terraceFarmer',type:'ambient',label:'Orin',x:440,y:440,url:ambient('farmer'),h:84,route:[[400,445],[510,470],[690,450],[560,400]],line:'The terrace is where we repair tools and practice. Below us, the village goes on.'},
 {key:'terraceCourier',type:'ambient',label:'Tobin',x:810,y:370,url:ambient('courier'),h:79,route:[[800,365],[870,410],[750,474],[670,370]],line:'The next contracts will be posted here from the Guild.'}
];
const terraceFg=[{key:'left-rail',depth:580,poly:[[0,446],[74,454],[140,480],[214,488],[301,512],[394,523],[457,500],[493,500],[499,559],[407,578],[330,554],[247,551],[162,535],[77,517],[0,510]],x:0,y:0,path:'assets/areas/terrace/fg-left-rail.png'},{key:'right-rail',depth:575,poly:[[852,526],[897,500],[960,489],[1054,485],[1140,452],[1280,420],[1280,491],[1188,524],[1070,550],[991,574],[930,550],[885,576]],x:0,y:0,path:'assets/areas/terrace/fg-right-rail.png'}];
const havenTiles={};for(let r=0;r<3;r++)for(let c=0;c<3;c++)havenTiles[r+','+c]=`assets/areas/haven/base-r${r}-c${c}.webp`;
const AREAS={
 haven:{id:'haven',label:'Haven Village',width:3840,height:2160,spawn:[cx+250,cy+510],cameraStart:[cx,cy],mask:'assets/areas/haven/area-walkmask.png',far:'assets/areas/haven/far.webp',farAvailable:false,tiles:havenTiles,regions:havenRegions,blocked:centralBlocked,entities:havenEntities,foreground,exits:[{key:'upper',to:'terrace',spawn:[640,598]}],lights:[[1210,347],[1299,342],[520,582],[181,733],[324,732],[1284,696],[1477,695],[1377,468]].map(atlasPoint),ambient:{petals:[[949,240],[1560,438]].map(atlasPoint),smoke:[[700,200],[1245,527]].map(atlasPoint),birds:true},music:null,encounterTable:[2,3,18]},
 terrace:{id:'terrace',label:'Haven Upper Terrace',width:1280,height:720,spawn:[640,598],cameraStart:[0,0],mask:'assets/areas/terrace/area-walkmask.png',far:null,farAvailable:false,tiles:{'0,0':'assets/areas/terrace/base-r0-c0.webp'},regions:terraceRegions,blocked:[{key:'anvil',poly:rect(143,336,50,38)},{key:'notice board',poly:rect(672,231,123,31)}],entities:terracePoints,foreground:terraceFg,exits:[{key:'lower',to:'haven',spawn:atlasPoint([690,384])}],lights:[[274,248],[660,185],[675,94],[921,181],[1080,192]],ambient:{petals:[[100,60],[430,24]],smoke:[[53,35]],birds:true},music:null,encounterTable:[]}
};
// Floor data: original enemy IDs are reused in new, explicitly provisional danger areas.
const floorOneThreats=AREAS.haven.entities.filter(n=>n.type==='enemy');
AREAS.haven.entities=AREAS.haven.entities.filter(n=>n.type!=='enemy');
Object.assign(AREAS.haven,{floor:1,safe:true,label:'Haven · First Light',encounterTable:[]});
Object.assign(AREAS.terrace,{floor:1,safe:true});
AREAS.haven.entities.push({key:'road',type:'portal',label:'Outer ward trail',x:atlasPoint([1450,525])[0],y:atlasPoint([1450,525])[1],h:34,icon:'→',radius:65});
AREAS.haven.exits.push({key:'road',to:'outskirts',spawn:[160,360]});
function dangerArea(id,label,floor,entities,exits,table){
 return {id,label, floor,safe:false,width:1280,height:720,spawn:[160,360],cameraStart:[0,0],mask:'assets/areas/'+id+'/area-walkmask.png',far:null,farAvailable:false,tiles:{'0,0':'assets/areas/'+id+'/base-r0-c0.webp'},regions:id==='forest'?[{key:'forest clearing',poly:[[0,351],[180,330],[320,215],[590,178],[805,205],[1030,235],[1215,255],[1280,350],[1280,410],[1160,425],[1030,540],[850,622],[560,627],[320,580],[145,465],[0,414]]},{key:'sovereign approach',poly:[[970,252],[1080,230],[1190,180],[1260,212],[1240,320],[1110,350]]}]:[{key:'ward clearing',poly:[[20,304],[157,241],[280,208],[580,214],[812,214],[1030,244],[1250,271],[1278,470],[1080,523],[850,552],[660,555],[410,524],[210,485],[85,435]]},{key:'ruin stairs',poly:[[850,220],[930,164],[955,141],[1019,146],[1044,182],[1090,217],[1000,257]]}],blocked:[],entities,foreground:[],exits,lights:[],ambient:{petals:[[640,110]],smoke:[],birds:true},music:null,encounterTable:table}
}
const returnPortal=(key,label,x,y)=>({key,type:'portal',label,x,y,h:38,icon:'←',radius:60});
const ward=floorOneThreats.map((n,i)=>({...n,x:[345,670,1050][i],y:[390,235,360][i],boss:n.key==='guardian',floor:1}));
AREAS.outskirts=dangerArea('outskirts','Haven Outer Ward',1,[returnPortal('town','Return to Haven',125,360),...ward,{key:'forestTrail',type:'portal',label:'Forest passage',x:985,y:199,h:42,icon:'↑',radius:65,requiresFloor:1},{key:'wardShrine',type:'object',label:'Broken wardstone',x:810,y:265,h:36,icon:'✦',line:'The stones hum with the energy of the floor guardian.'},{key:'hunt1',type:'bounty',label:'Bounty trail',x:650,y:515,h:36,icon:'◇'}],[{key:'town',to:'haven',spawn:atlasPoint([1397,454])},{key:'forestTrail',to:'forest',spawn:[160,360],requiresFloor:1}],[2,3,18]);
const forestEnemies=[{key:'forestWisp',label:'Hush Wisp',id:5,x:330,y:320},{key:'forestHunter',label:'Briar Hunter',id:6,x:655,y:230},{key:'forestGolem',label:'Rootbound Sentinel',id:7,x:870,y:355},{key:'forestBoss',label:'Heartwood Sovereign',id:21,x:1080,y:320,boss:true}].map(n=>({...n,type:'enemy',h:n.boss?105:75,floor:2,level:n.boss?8:5}));
AREAS.forest=dangerArea('forest','Whispering Forest',2,[returnPortal('forestHome','Teleport to Haven',125,360),...forestEnemies,{key:'wardReturn',type:'portal',label:'Return to outer ward',x:220,y:385,h:38,icon:'←',radius:55},{key:'forestCrystal',type:'object',label:'Soulglass checkpoint',x:845,y:245,h:36,icon:'✧',line:'The crystal records your expedition. Your location is saved as you travel.'},{key:'hunt2',type:'bounty',label:'Bounty trail',x:655,y:515,h:36,icon:'◇'}],[{key:'forestHome',to:'haven',spawn:atlasPoint([1397,454])},{key:'wardReturn',to:'outskirts',spawn:[930,240]}],[5,6,7,21]);
return Object.freeze({tileW,tileH,AREAS,worldVersion:2,centerOffset:[cx,cy],camera:{smoothing:14,deadZoneX:0,deadZoneY:0,zoomMin:1,zoomMax:1.3,areaZoom:1.25,dialogueZoom:1,parallax:.4,preloadRadius:1},movement:{speed:155,slowScale:.64,acceleration:12,stopThreshold:0.5,arrivalRadius:7,interactRadius:85,routeGrid:18,pathSample:8,routeLimit:40000,exitCooldownMs:700},fx:{petals:15,smoke:8,birds:3,dust:12,dayMinutesPerSec:2.4,glowRadius:48,dayDawn:360,dayFull:480,dayDusk:1080,nightFull:1200,nightOpacity:.50,ambientSpeed:28,patrolCycle:85,doorMs:140,wellOre:1,cherryVigor:10,tagRadius:140},mask:{walkThreshold:100,slowThreshold:220},floors:{1:{label:'First Light',boss:'guardian',area:'outskirts'},2:{label:'Whispering Forest',boss:'forestBoss',area:'forest'}},progression:{forestHP:90,forestBossHP:145,forestPower:.92,forestBossPower:1.05,forestXP:48,forestBossXP:100,forestCredits:28,forestBossCredits:80,forestOre:2,forestBossOre:4,bountyPool:[2,3,4,5,6,7],bountyDayMax:2,bountyLifetimeMax:20,bountyRewardBase:10,bountyCreditCap:24,bountyXPCap:24,bountyBaseHP:62,bountyHPPerLevel:2,bountyHPMax:120,bountyPower:.85},skills:{definitions:[{key:'light',name:'Lumen Thread',level:1,cost:2,cooldown:50},{key:'heavy',name:'Rift Hammer',level:2,cost:4,cooldown:80},{key:'special',name:'Echo Arc',level:2,cost:0,cooldown:120},{key:'awaken',name:'Soul Mantle',level:3,cost:0,cooldown:180},{key:'ultimate',name:'Astral Rend',level:4,cost:0,cooldown:240}],usesPerLevel:8,maxProficiency:5,sparkCount:9,staggerFrames:100,staggerMultiplier:1.2,hardcoreGoldCap:20,hardcoreGoldRate:.1,charmCost:3,rarities:['Common','Fine','Rare','Exalted']},cinema:{regularRounds:1,bossRounds:3,versusMs:1450,roundMs:850,fightMs:450,finalHoldMs:380,finisherMs:1250,heavyStop:7,bonusCredits:15,bonusOre:1,zoomMin:1,zoomMax:1.18,zoomSmoothing:.09,damageLifeMs:700,damageLimit:6,arenaW:640,arenaH:360},audio:{defaultVolume:.65,volumeSteps:[.25,.5,.65,1],stepMs:420,nightMs:6500,tones:{click:440,menu:620,level:880,quest:760,step:125,slam:85,warning:65,night:165}},ui:{mapW:216,mapH:124,mapPadding:7,mapRefreshMs:200,logLifeMs:11500,logFadeMs:8500,logLimit:4,logDedupMs:1800,opacityDefault:.88,opacitySteps:[.72,.88,1],companionHP:100,colors:{friendly:'#f4f7f8',quest:'#ffd472',hostile:'#ff9b56',boss:'#ff626b',exit:'#80d9d0'}}});
});
