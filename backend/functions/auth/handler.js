import {ok} from '../../shared/response.js'
export const handler=async()=>ok({service:'auth',message:'Cognito authorizer is configured at the API edge'})
