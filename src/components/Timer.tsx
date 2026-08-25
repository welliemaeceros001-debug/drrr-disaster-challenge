import { useEffect,useState } from 'react';
export default function Timer({endAt,onExpire,label='TIME LEFT'}:{endAt:number;onExpire:()=>void;label?:string}){
 const [left,setLeft]=useState(()=>Math.max(0,Math.ceil((endAt-Date.now())/1000)));
 useEffect(()=>{const tick=()=>{const n=Math.max(0,Math.ceil((endAt-Date.now())/1000));setLeft(n);if(n<=0)onExpire()};tick();const id=setInterval(tick,250);return()=>clearInterval(id)},[endAt,onExpire]);
 const m=Math.floor(left/60),s=left%60; return <div className={'timer '+(left<=30?'danger':'')} role="timer" aria-live="polite"><span>{label}</span><strong>{String(m).padStart(2,'0')}:{String(s).padStart(2,'0')}</strong></div>
}
