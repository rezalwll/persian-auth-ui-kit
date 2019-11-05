/** calculate the prioritized latency from a numeric series. */
export function calculateAnalyticsPrioritizedLatency(values) {
  return values.reduce((sum, value) => sum + value, 0);
}
