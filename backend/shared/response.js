export const json=(statusCode,body)=>({statusCode,headers:{'content-type':'application/json','access-control-allow-origin':'*'},body:JSON.stringify(body)})
export const ok=(body,statusCode=200)=>json(statusCode,body)
export const bad=(message,statusCode=400)=>json(statusCode,{error:{code:statusCode===403?'FORBIDDEN':'BAD_REQUEST',message}})
export const handle=(fn)=>async(event)=>{try{return await fn(event)}catch(error){console.error('request_failed',{name:error.name,message:error.message});return bad('Request could not be completed',error.statusCode||500)}}
