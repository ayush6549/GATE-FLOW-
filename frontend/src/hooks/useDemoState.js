import { useEffect, useState } from 'react'
import { readStore, writeStore } from '../services/storage'
export function useDemoState(key,initialValue){const [value,setValue]=useState(()=>readStore(key,initialValue));useEffect(()=>writeStore(key,value),[key,value]);return [value,setValue]}
