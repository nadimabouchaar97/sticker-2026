// DEMO ONLY: fake database held in memory. Nothing is saved anywhere.
const store=window.__store=new Map();const lis=new Set();
const notify=()=>setTimeout(()=>lis.forEach(f=>f()),0);
window.__notify=notify;
const merge=(a,b)=>{const o={...a};for(const k in b)o[k]=(b[k]&&typeof b[k]==='object'&&!Array.isArray(b[k])&&o[k]&&typeof o[k]==='object')?merge(o[k],b[k]):b[k];return o};
export const getFirestore=()=>({});
export const doc=(db,...p)=>({path:p.join('/')});
export const collection=(db,...p)=>({path:p.join('/')});
export const serverTimestamp=()=>Date.now();
export async function getDoc(r){return {exists:()=>store.has(r.path),data:()=>store.get(r.path)}}
export async function setDoc(r,d,o){store.set(r.path,o&&o.merge&&store.has(r.path)?merge(store.get(r.path),d):JSON.parse(JSON.stringify(d)));notify()}
export function onSnapshot(c,f){
  const n=c.path.split('/').length;let run;
  if(n%2===0)run=()=>f({exists:()=>store.has(c.path),data:()=>store.get(c.path),metadata:{hasPendingWrites:false}});
  else run=()=>{const docs=[...store.keys()].filter(k=>k.startsWith(c.path+'/')&&k.split('/').length===n+1).map(k=>({id:k.split('/').pop(),data:()=>store.get(k)}));f({docs,metadata:{hasPendingWrites:false}})};
  lis.add(run);setTimeout(run,5);return()=>lis.delete(run);
}
