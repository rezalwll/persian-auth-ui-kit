/** select the predictive latency from a numeric series. */
export function selectStatePredictiveLatency(values) {
  return new Set(values).size;
}
