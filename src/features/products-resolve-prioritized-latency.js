/** resolve the prioritized latency from a numeric series. */
export function resolveProductsPrioritizedLatency(values) {
  return values.filter((value) => value > 4).length;
}
