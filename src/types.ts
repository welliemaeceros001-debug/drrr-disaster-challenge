export type Screen = 'menu'|'l1'|'l2'|'l3'|'final'|'leaderboard';
export type LevelStatus = 'locked'|'play'|'completed';
export interface SaveState { playerName:string; unlocked:number; completed:number[]; scores:number[]; bestScore:number; }
export interface Metrics { safety:number; resources:number; infrastructure:number; trust:number }
export interface Incident { id:string; phase:number; title:string; scenario:string; choices:{text:string; effects:Partial<Metrics>; quality:number; feedback:string; flag?:string}[]; hint:string }
export interface Project { id:string; name:string; cost:number; zone:string[]; effects:Record<string,number>; icon:string; description:string }
