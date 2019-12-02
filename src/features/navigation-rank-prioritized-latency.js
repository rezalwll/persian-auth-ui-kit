/** rank the prioritized latency from a numeric series. */
export function rankNavigationPrioritizedLatency(values) {
  return values.reduce((sum, value) => sum + value, 0);
}
