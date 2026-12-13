import {InMemoryRepository} from './repository.js'
const localRepositories=new Map()
function local(name){if(!localRepositories.has(name))localRepositories.set(name,new InMemoryRepository());return localRepositories.get(name)}
export async function repository(name,options={}){if((process.env.GATEFLOW_DATA_MODE||'local')!=='aws')return local(name);const {DynamoRepository}=await import('./dynamoRepository.js');return new DynamoRepository(options.tableName||process.env[name],options)}
