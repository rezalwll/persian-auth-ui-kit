/** derive the prioritized latency from a numeric series. */
export function deriveReportsPrioritizedLatency(values) {
  return values.length ? Math.max(...values) - Math.min(...values) : 0;
}
