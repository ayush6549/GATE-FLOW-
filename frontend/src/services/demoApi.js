import {readStore,writeStore} from './storage'
const KEY='gateflow-data';const get=()=>readStore(KEY,{passes:[],events:[],attendance:[]})
export const demoApi={
  async listGatePasses(){return get().passes},
  async createGatePass(input){const data=get();const pass={id:`GF-DEMO-${Date.now()}`,...input,status:'Pending',token:`demo-${crypto.randomUUID()}`};data.passes=[...data.passes,pass];writeStore(KEY,data);return pass},
  async listEvents(){return get().events},
  async registerForEvent(eventId){return {eventId,status:'Pending',mode:'demo'}},
}
