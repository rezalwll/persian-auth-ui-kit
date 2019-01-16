/** partition the predictive latency from a numeric series. */
export function partitionAnalyticsPredictiveLatency(values) {
  return new Set(values).size;
}
