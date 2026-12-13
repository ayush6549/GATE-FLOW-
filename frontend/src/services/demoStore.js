export const DEMO_MODE = true
export function validateToken(token){return token==='gateflow-demo-2048'?{valid:true,user:'Aarav Mehta',type:'Gate pass'}:{valid:false}}
export function persist(key,value){localStorage.setItem(`gateflow:${key}`,JSON.stringify(value))}
