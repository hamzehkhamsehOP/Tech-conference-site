const STORAGE_KEY = "techconf:saved-sessions";
const EMPTY: readonly string[] = Object.freeze([]);

type Listener = () => void;
const listeners = new Set<Listener>();

let savedIds: readonly string[] | null = null;

function parse(raw: string | null): readonly string[] {
  if (!raw) return EMPTY;
  try {
    const value: unknown = JSON.parse(raw);
    return Array.isArray(value)
      ? value.filter((item): item is string => typeof item === "string")
      : EMPTY;
  } catch {
    return EMPTY;
  }
}

function readStorage(): readonly string[] {
  try {
    return parse(window.localStorage.getItem(STORAGE_KEY));
  } catch {
    return EMPTY;
  }
}

function write(next: readonly string[]) {
  savedIds = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
  }
  listeners.forEach((listener) => listener());
}

function handleStorage(event: StorageEvent) {
  if (event.key !== null && event.key !== STORAGE_KEY) return;
  savedIds = readStorage();
  listeners.forEach((listener) => listener());
}

export const savedScheduleService = {
  subscribe(listener: Listener): () => void {
    listeners.add(listener);
    if (listeners.size === 1) window.addEventListener("storage", handleStorage);
    return () => {
      listeners.delete(listener);
      if (listeners.size === 0) window.removeEventListener("storage", handleStorage);
    };
  },

  getSnapshot(): readonly string[] {
    if (savedIds === null) savedIds = readStorage();
    return savedIds;
  },

  getServerSnapshot(): readonly string[] {
    return EMPTY;
  },

  isSaved(sessionId: string): boolean {
    return savedScheduleService.getSnapshot().includes(sessionId);
  },

  save(sessionId: string) {
    const current = savedScheduleService.getSnapshot();
    if (!current.includes(sessionId)) write([...current, sessionId]);
  },

  remove(sessionId: string) {
    const current = savedScheduleService.getSnapshot();
    if (current.includes(sessionId)) write(current.filter((id) => id !== sessionId));
  },

  toggle(sessionId: string) {
    if (savedScheduleService.isSaved(sessionId)) savedScheduleService.remove(sessionId);
    else savedScheduleService.save(sessionId);
  },

  clear() {
    write(EMPTY);
  },
};
