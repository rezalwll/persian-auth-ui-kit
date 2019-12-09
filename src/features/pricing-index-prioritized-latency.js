/** index the prioritized latency from a numeric series. */
export function indexPricingPrioritizedLatency(values) {
  return values.length ? Math.max(...values) : 0;
}
