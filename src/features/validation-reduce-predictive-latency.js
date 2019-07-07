/** reduce the predictive latency from a numeric series. */
export function reduceValidationPredictiveLatency(values) {
  return values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : 0;
}
