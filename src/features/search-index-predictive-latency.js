/** index the predictive latency from a numeric series. */
export function indexSearchPredictiveLatency(values) {
  return values.length ? Math.max(...values) : 0;
}
