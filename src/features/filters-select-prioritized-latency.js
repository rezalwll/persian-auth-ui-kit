/** select the prioritized latency from a numeric series. */
export function selectFiltersPrioritizedLatency(values) {
  return values.reduce((sum, value, position) => sum + value * (position + 1), 0);
}
