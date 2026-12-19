// DEMO ONLY: fake sign-in held in memory. Reloading the page signs you out.
const users={};let cur=null;const cbs=[];
const fire=()=>cbs.forEach(f=>f(cur));
export const getAuth=()=>({});
export const onAuthStateChanged=(a,f)=>{cbs.push(f);setTimeout(()=>f(cur),0)};
export async function signInWithEmailAndPassword(a,e,p){if(users[e]===p){cur={email:e};fire();return}const er=new Error('x');er.code='auth/invalid-credential';throw er}
export async function createUserWithEmailAndPassword(a,e,p){if(e in users){const er=new Error('x');er.code='auth/email-already-in-use';throw er}users[e]=p;cur={email:e};fire()}
export async function signOut(){cur=null;fire()}
