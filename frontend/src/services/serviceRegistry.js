import {createApiClient} from './apiClient'
import {demoApi} from './demoApi'
export function createServices({mode=import.meta.env.VITE_DATA_MODE||'demo',baseUrl=import.meta.env.VITE_API_BASE_URL||''}={}){return {mode,api:mode==='aws'?createApiClient({baseUrl}):demoApi}}
