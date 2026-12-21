import { savedScheduleService } from "@/services/savedScheduleService";
import { useSyncExternalStore } from "react";

export function useSavedSessions() {
  const savedIds = useSyncExternalStore(
    savedScheduleService.subscribe,
    savedScheduleService.getSnapshot,
    savedScheduleService.getServerSnapshot,
  );

  return {
    savedIds,
    count: savedIds.length,
    isSaved: (sessionId: string) => savedIds.includes(sessionId),
    toggle: savedScheduleService.toggle,
    remove: savedScheduleService.remove,
    clear: savedScheduleService.clear,
  };
}
