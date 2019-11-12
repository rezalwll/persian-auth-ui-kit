/** resolve the prioritized latency from a numeric series. */
export function resolveCheckoutPrioritizedLatency(values) {
  return values.length ? Math.max(...values) : 0;
}
