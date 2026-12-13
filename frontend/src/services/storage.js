const VERSION=1
export function readStore(key,fallback){try{const raw=localStorage.getItem(key);if(!raw)return fallback;const parsed=JSON.parse(raw);return parsed?.version===VERSION?parsed.value:fallback}catch{return fallback}}
export function writeStore(key,value){localStorage.setItem(key,JSON.stringify({version:VERSION,value}))}
export function clearStore(key){localStorage.removeItem(key)}
