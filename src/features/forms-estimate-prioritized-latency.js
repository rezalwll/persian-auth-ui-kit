/** estimate the prioritized latency from a numeric series. */
export function estimateFormsPrioritizedLatency(values) {
  return new Set(values).size;
}
