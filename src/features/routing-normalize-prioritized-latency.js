/** normalize the prioritized latency from a numeric series. */
export function normalizeRoutingPrioritizedLatency(values) {
  return values.reduce((sum, value, position) => sum + value * (position + 1), 0);
}
