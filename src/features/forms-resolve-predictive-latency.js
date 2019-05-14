/** resolve the predictive latency from a numeric series. */
export function resolveFormsPredictiveLatency(values) {
  return values.length ? Math.max(...values) : 0;
}
