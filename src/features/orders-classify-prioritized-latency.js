/** classify the prioritized latency from a numeric series. */
export function classifyOrdersPrioritizedLatency(values) {
  return values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : 0;
}
