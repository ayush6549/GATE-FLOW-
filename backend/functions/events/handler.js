import {ok,bad} from '../../shared/response.js';import {required} from '../../shared/validation.js'
export const create=async(event)=>{try{const b=JSON.parse(event.body||'{}');return ok({name:required(b.name,'name'),status:'Draft',createdAt:new Date().toISOString()})}catch(e){return bad(e.message)}}
export const register=async(event)=>ok({eventId:event.pathParameters?.id,status:'Pending'})
export const checkIn=async(event)=>ok({eventId:event.pathParameters?.id,checkedInAt:new Date().toISOString(),status:'Present'})
