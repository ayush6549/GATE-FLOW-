export function bodyOf(event){try{return JSON.parse(event?.body||'{}')}catch{throw new Error('Request body must be valid JSON')}}
export function pathId(event,name='id'){const value=event?.pathParameters?.[name];if(!value)throw new Error(`${name} is required`);return value}
