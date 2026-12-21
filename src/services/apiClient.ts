const DEFAULT_LATENCY_MS = 350;

export function simulateLatency(ms: number = DEFAULT_LATENCY_MS): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  return new Promise((resolve) => setTimeout(resolve, ms));
}
