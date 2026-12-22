import { createContext, ReactNode, useContext, useEffect, useState } from 'react';

const STORAGE_KEY = 'techconfi:saved-sessions';

type ScheduleContextValue = {
  savedIds: string[],
  count: number;
  isSaved: (sessionId:string)=>boolean,
  toggle: (sessionId: string)=>void;
  remove: (sessionId:string) =>void;
  clear: () =>void;
}
const ScheduleContext = createContext<ScheduleContextValue | undefined>(undefined)

export function ScheduleProvider({children}:{children: ReactNode}){
  const [savedIds, setSavedIds] = useState<string[]>([])

  function remove(sessionId:string){
    setSavedIds((current)=>current.filter((id)=>id !==sessionId))
  }

  function isSaved(sessionId: string):boolean{
    return savedIds.includes(sessionId);
  }
  function toggle(sessionId: string):  void {
    setSavedIds((current) =>
      current.includes(sessionId)
        ? current.filter((id) => id !== sessionId)
        : [...current, sessionId]
    );
  }


  function clear(){
    setSavedIds([]);
  }

  useEffect(()=>{
    try{
      const stored = localStorage.getItem(STORAGE_KEY);
      if(stored){
        const parsedSessions = JSON.parse(stored);

        if(Array.isArray(parsedSessions)){
         setSavedIds(parsedSessions);
        }
      }
    }
    catch{

      }
    },[])

    useEffect(()=>{
      try{
        localStorage.setItem(STORAGE_KEY,JSON.stringify(savedIds))
      }
      catch{

      }
    },[savedIds])

    return(
      <ScheduleContext.Provider
        value={{
          savedIds,
          count: savedIds.length,
          isSaved,
          toggle,
          remove,clear
        }}
        >{children}</ScheduleContext.Provider>
    )
}

export function useSchedule(){
  const context = useContext(ScheduleContext);

  if(context ===undefined){
    throw new Error('useShecdule cannot be used outside the provider')
  }
  return context;
}