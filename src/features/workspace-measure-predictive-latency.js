/** measure the predictive latency from a numeric series. */
export function measureWorkspacePredictiveLatency(values) {
  return values.filter((value) => value > 4).length;
}
