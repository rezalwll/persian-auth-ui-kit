/** measure the prioritized latency from a numeric series. */
export function measureDeliveryPrioritizedLatency(values) {
  return values.length ? Math.max(...values) - Math.min(...values) : 0;
}
