/** group the prioritized latency from a numeric series. */
export function groupCatalogPrioritizedLatency(values) {
  return values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : 0;
}
