import type { Incident } from '../types';
export const disasters = ['Typhoon','Flood','Earthquake','Landslide','Fire','Storm surge','Tsunami','Volcanic eruption'];
export const commanderIncidents: Incident[] = [
{id:'warn',phase:1,title:'Uncertain Early Warning',scenario:'Monitoring shows a fast-changing threat. Some residents distrust the first bulletin.',hint:'A warning works best when it is specific, official, accessible, and actionable.',choices:[
{text:'Issue a clear, multilingual advisory with risk zones and actions.',effects:{resources:-4,trust:8,safety:8},quality:3,feedback:'People begin protective action early.',flag:'warned'},
{text:'Wait for certainty before informing the public.',effects:{safety:-9,trust:-5},quality:0,feedback:'Preparation time is lost and rumors fill the gap.'},
{text:'Post a vague alert without locations or instructions.',effects:{trust:-7,resources:-1},quality:1,feedback:'Residents receive information but cannot act confidently.'},
{text:'Share an unverified dramatic forecast to force compliance.',effects:{trust:-12,safety:2},quality:1,feedback:'Fear rises, but credibility falls sharply.'}]},
{id:'evac',phase:1,title:'High-Risk Neighborhood',scenario:'A dense community lies inside the projected danger zone. Transport is limited.',hint:'Prioritize people with the highest exposure and the least capacity to self-evacuate.',choices:[
{text:'Begin phased evacuation, starting with high-risk households.',effects:{resources:-9,safety:12,trust:5},quality:3,feedback:'The most exposed residents move before routes deteriorate.',flag:'evacuated'},
{text:'Evacuate every district at once.',effects:{resources:-18,infrastructure:-4,trust:-3,safety:5},quality:1,feedback:'Roads gridlock and scarce transport is spread too thin.'},
{text:'Keep everyone home until impact is visible.',effects:{safety:-16,trust:-7},quality:0,feedback:'Residents are trapped after conditions worsen.'},
{text:'Ask families to decide without official guidance.',effects:{safety:-8,trust:-8},quality:1,feedback:'Unequal access to transport leaves vulnerable residents behind.'}]},
{id:'hospital',phase:1,title:'Hospital Continuity',scenario:'The district hospital has backup power for only six hours.',hint:'Critical facilities need redundancy and prioritized logistics.',choices:[
{text:'Prioritize fuel delivery and transfer high-dependency patients if needed.',effects:{resources:-10,safety:10,infrastructure:5},quality:3,feedback:'Critical care remains operational.',flag:'hospital'},
{text:'Use all ambulances to move equipment.',effects:{resources:-8,safety:-7,infrastructure:3},quality:1,feedback:'Equipment moves, but emergency transport becomes unavailable.'},
{text:'Assume the power supply will recover.',effects:{safety:-12,infrastructure:-9,trust:-4},quality:0,feedback:'A preventable continuity failure develops.'},
{text:'Close the hospital immediately.',effects:{resources:-4,safety:-10,trust:-8},quality:1,feedback:'Patients lose local access to urgent care.'}]},
{id:'roads',phase:2,title:'Transportation Bottleneck',scenario:'Debris and congestion threaten the main evacuation route.',hint:'Keep one protected route for evacuation and emergency access.',choices:[
{text:'Deploy clearing teams and establish one-way evacuation lanes.',effects:{resources:-8,infrastructure:8,safety:7},quality:3,feedback:'Movement improves for evacuees and responders.',flag:'route'},
{text:'Let traffic self-organize.',effects:{infrastructure:-8,safety:-8},quality:0,feedback:'Conflicting flows create gridlock.'},
{text:'Close every road into the area.',effects:{safety:2,trust:-7,infrastructure:-4},quality:1,feedback:'Exposure falls slightly, but responders also lose access.'},
{text:'Reserve the route only for government vehicles.',effects:{trust:-10,safety:-4,resources:1},quality:1,feedback:'Public evacuation slows and confidence drops.'}]},
{id:'water',phase:2,title:'Water Contamination Report',scenario:'A treatment intake may be contaminated. Confirmation will take hours.',hint:'Use precautionary public-health measures while testing continues.',choices:[
{text:'Issue a boil-water advisory and distribute safe water to priority sites.',effects:{resources:-9,safety:10,trust:6},quality:3,feedback:'Illness risk is contained while evidence is gathered.',flag:'water'},
{text:'Say nothing until laboratory confirmation.',effects:{safety:-10,trust:-4},quality:0,feedback:'Potential exposure continues.'},
{text:'Shut the entire water network without relief supplies.',effects:{safety:-4,trust:-8,infrastructure:-3},quality:1,feedback:'Contamination risk falls, but critical water access collapses.'},
{text:'Tell residents that reports are exaggerated.',effects:{trust:-12,safety:-7},quality:0,feedback:'Official credibility is damaged.'}]},
{id:'shelter',phase:2,title:'Crowded Evacuation Center',scenario:'The main shelter is nearing capacity; sanitation and accessibility are strained.',hint:'Safe evacuation includes dignity, accessibility, health, and overflow planning.',choices:[
{text:'Open a cleared overflow site with registration, WASH, and accessibility support.',effects:{resources:-11,safety:9,trust:7},quality:3,feedback:'Capacity expands without trading one hazard for another.',flag:'shelter'},
{text:'Keep admitting people beyond safe capacity.',effects:{resources:-3,safety:-9,trust:-3},quality:1,feedback:'Crowding creates health and protection risks.'},
{text:'Turn away arrivals without alternatives.',effects:{safety:-12,trust:-12},quality:0,feedback:'Exposed families have nowhere safe to go.'},
{text:'Use a building in the hazard zone because it is nearby.',effects:{safety:-15,resources:-5},quality:0,feedback:'The shelter itself becomes exposed.'}]},
{id:'rumor',phase:2,title:'Viral Misinformation',scenario:'A viral post claims a dam has failed. Panic is spreading.',hint:'Correct misinformation quickly using trusted, repeated channels.',choices:[
{text:'Verify with operators, publish a timestamped correction, and repeat it across channels.',effects:{resources:-3,trust:10,safety:4},quality:3,feedback:'Panic eases and trusted sources regain attention.'},
{text:'Ignore it so the post loses attention.',effects:{trust:-7,safety:-4},quality:1,feedback:'The information vacuum lets the rumor grow.'},
{text:'Threaten anyone who reposts it.',effects:{trust:-12},quality:0,feedback:'Fear of authorities undermines future reporting.'},
{text:'Repeat the claim as a precaution.',effects:{safety:-2,resources:-8,trust:-9},quality:0,feedback:'Unnecessary movement and congestion increase.'}]},
{id:'responders',phase:3,title:'Responder Fatigue',scenario:'Crews have worked continuously and are making errors.',hint:'Responder safety sustains operational capacity.',choices:[
{text:'Rotate teams, enforce safety checks, and activate trained auxiliaries.',effects:{resources:-6,safety:7,infrastructure:5},quality:3,feedback:'Operations continue with fewer preventable injuries.'},
{text:'Order crews to continue until the emergency ends.',effects:{safety:-8,infrastructure:-6},quality:0,feedback:'Fatigue causes injuries and poor decisions.'},
{text:'Send unbriefed volunteers into hazardous areas.',effects:{safety:-12,trust:-3},quality:0,feedback:'Good intentions create additional casualties.'},
{text:'Suspend all response activity.',effects:{resources:4,safety:-7,infrastructure:-7},quality:1,feedback:'Crews rest, but critical gaps remain.'}]},
{id:'secondary',phase:3,title:'Secondary Hazard',scenario:'Field reports indicate a new hazard may affect an occupied shelter.',hint:'Reassess risk continuously; a safe place can become unsafe.',choices:[
{text:'Rapidly assess and relocate occupants through a verified safe route.',effects:{resources:-8,safety:11,trust:5},quality:3,feedback:'Adaptive planning prevents a secondary disaster.',flag:'adaptive'},
{text:'Avoid moving people because relocation causes anxiety.',effects:{safety:-13,trust:-5},quality:0,feedback:'The known secondary risk is left unmanaged.'},
{text:'Announce relocation before checking a destination.',effects:{resources:-4,trust:-6,safety:-3},quality:1,feedback:'Movement begins without a safe receiving site.'},
{text:'Ask shelter residents to vote on whether the hazard is real.',effects:{safety:-8,trust:-2},quality:1,feedback:'Risk assessment is delayed.'}]},
{id:'search',phase:3,title:'Missing Residents',scenario:'Families report missing residents near the impact area.',hint:'Search operations require accountability and risk-based deployment.',choices:[
{text:'Use last-known locations, team check-ins, and hazard-qualified search crews.',effects:{resources:-10,safety:9,trust:8},quality:3,feedback:'Search is targeted and responder risk is controlled.'},
{text:'Allow relatives to enter and search independently.',effects:{safety:-14,trust:-2},quality:0,feedback:'Untrained people become additional victims.'},
{text:'Search every location in random order.',effects:{resources:-13,safety:2},quality:1,feedback:'Effort is spent inefficiently during a time-critical operation.'},
{text:'Wait until all hazards disappear.',effects:{safety:-10,trust:-9},quality:0,feedback:'The survivable search window narrows.'}]},
{id:'relief',phase:4,title:'Relief Distribution',scenario:'Supplies are limited and queues are tense.',hint:'Transparent, needs-based distribution protects trust and equity.',choices:[
{text:'Publish criteria, prioritize urgent needs, track stocks, and create accessible queues.',effects:{resources:-10,safety:6,trust:11},quality:3,feedback:'Scarce supplies reach those at greatest risk.',flag:'equity'},
{text:'Distribute equally to whoever arrives first.',effects:{resources:-12,trust:-3,safety:-4},quality:1,feedback:'People with mobility or information barriers are disadvantaged.'},
{text:'Give supplies only to community leaders.',effects:{resources:-7,trust:-10},quality:0,feedback:'Perceived favoritism sparks conflict.'},
{text:'Delay distribution until there is enough for everyone.',effects:{safety:-8,trust:-7,resources:1},quality:0,feedback:'Urgent needs go unmet.'}]},
{id:'recovery',phase:4,title:'Early Recovery Decision',scenario:'The immediate threat is easing. Pressure grows to rebuild quickly in the same damaged area.',hint:'Recovery should reduce future risk, not recreate it.',choices:[
{text:'Use risk maps, safer standards, and community consultation before rebuilding.',effects:{resources:-8,infrastructure:12,trust:7,safety:6},quality:3,feedback:'Recovery becomes an opportunity to build back better.',flag:'recovery'},
{text:'Rebuild exactly as before to restore normality quickly.',effects:{resources:-12,infrastructure:2,safety:-7},quality:1,feedback:'Pre-disaster vulnerabilities are reconstructed.'},
{text:'Ban rebuilding without offering alternatives.',effects:{safety:2,trust:-13},quality:1,feedback:'Risk is addressed without social protection.'},
{text:'Leave all recovery decisions to private donors.',effects:{trust:-7,infrastructure:-4},quality:0,feedback:'Coordination and public accountability weaken.'}]}
];
