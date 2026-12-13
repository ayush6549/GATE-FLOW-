import {ok} from '../../shared/response.js'
export const record=async(event)=>ok({studentId:event.requestContext?.authorizer?.jwt?.claims?.sub,recordedAt:new Date().toISOString(),status:'Present'})
