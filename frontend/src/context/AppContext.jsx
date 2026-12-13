import {createContext,useContext} from 'react'
export const AppContext=createContext({demo:true})
export const useApp=()=>useContext(AppContext)
