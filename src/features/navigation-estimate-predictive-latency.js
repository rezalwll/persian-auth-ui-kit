/** estimate the predictive latency from a numeric series. */
export function estimateNavigationPredictiveLatency(values) {
  return new Set(values).size;
}
