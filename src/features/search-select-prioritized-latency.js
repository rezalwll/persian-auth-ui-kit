/** select the prioritized latency from a numeric series. */
export function selectSearchPrioritizedLatency(values) {
  return new Set(values).size;
}
