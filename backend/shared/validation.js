export const required=(value,name)=>{if(typeof value!=='string'||!value.trim())throw new Error(`${name} is required`);if(value.length>500)throw new Error(`${name} is too long`);return value.trim()}
export const isoDate=(value,name)=>{const date=new Date(value);if(!value||Number.isNaN(date.getTime()))throw new Error(`${name} must be a valid date`);return date.toISOString()}
export const now=()=>new Date().toISOString()
