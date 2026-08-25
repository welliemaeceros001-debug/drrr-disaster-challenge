import type { Project } from '../types';
export const zones = [
{id:'river',name:'River Zone',icon:'🌊',risk:'HIGH',x:8,y:57,w:26,h:30},{id:'school',name:'School',icon:'🏫',risk:'MEDIUM',x:38,y:8,w:22,h:20},{id:'hospital',name:'Hospital',icon:'🏥',risk:'MEDIUM',x:67,y:8,w:23,h:20},{id:'residential',name:'Residential Area',icon:'🏠',risk:'HIGH',x:37,y:35,w:25,h:25},{id:'business',name:'Business District',icon:'🏢',risk:'MEDIUM',x:66,y:35,w:24,h:25},{id:'hazard',name:'Hazard Zone',icon:'🌋',risk:'EXTREME',x:8,y:8,w:24,h:37},{id:'power',name:'Power Station',icon:'⚡',risk:'HIGH',x:65,y:68,w:25,h:22},{id:'open',name:'Open Space',icon:'🌳',risk:'LOW',x:37,y:68,w:23,h:22}];
export const projects:Project[] = [
{id:'barrier',name:'Flood Control Barrier',cost:15,zone:['river'],icon:'🌊',description:'Reduce river overflow and protect downstream assets.',effects:{flood:20,infra:8}},
{id:'warning',name:'Early Warning System',cost:8,zone:['river','school','hospital','residential','business','hazard','power','open'],icon:'📡',description:'Improve detection, alerts, and protective action.',effects:{preparedness:15,evac:8}},
{id:'schoolup',name:'Earthquake-Resistant School',cost:12,zone:['school'],icon:'🏫',description:'Retrofit structural and non-structural school hazards.',effects:{infra:15,population:8}},
{id:'evac',name:'Evacuation Center',cost:10,zone:['open','school'],icon:'🛟',description:'Accessible safe shelter with basic services.',effects:{evac:20,population:7}},
{id:'fire',name:'Fire Station',cost:9,zone:['business','residential'],icon:'🚒',description:'Reduce fire response time and cascading loss.',effects:{response:20,infra:5}},
{id:'drain',name:'Drainage Improvement',cost:7,zone:['river','residential','business'],icon:'🛣️',description:'Move rainfall safely and reduce urban flooding.',effects:{flood:10,infra:3}},
{id:'relocate',name:'Relocate High-Risk Housing',cost:20,zone:['residential','hazard'],icon:'🏘️',description:'Reduce exposure through supported safe relocation.',effects:{exposure:30,population:15}},
{id:'supplies',name:'Emergency Supplies',cost:5,zone:['hospital','school','open'],icon:'📦',description:'Pre-position water, medical, and shelter supplies.',effects:{response:10,preparedness:7}},
{id:'powergrid',name:'Resilient Power Upgrade',cost:14,zone:['power','hospital'],icon:'⚡',description:'Protect substations and add critical backup power.',effects:{infra:15,response:5}},
{id:'slope',name:'Slope Stabilization',cost:13,zone:['hazard'],icon:'⛰️',description:'Drain, reinforce, and monitor unstable slopes.',effects:{landslide:25,infra:5}}
];
export const cityDisasters=['Major typhoon','Strong earthquake','River flood','Wildfire and urban fire','Volcanic ashfall'];
