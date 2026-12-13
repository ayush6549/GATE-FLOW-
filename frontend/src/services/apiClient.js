export function createApiClient({baseUrl='',fetcher=fetch}={}){
  return {request:async(path,{method='GET',body,token}={})=>{const response=await fetcher(`${baseUrl}${path}`,{method,headers:{'content-type':'application/json',...(token?{authorization:`Bearer ${token}`}:{})},...(body?{body:JSON.stringify(body)}:{})});let payload;try{payload=await response.json()}catch{payload={error:{message:'Invalid server response'}}}if(!response.ok)throw new Error(payload?.error?.message||'Request failed');return payload}}
}
