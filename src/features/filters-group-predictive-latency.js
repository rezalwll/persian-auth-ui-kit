/** group the predictive latency from a numeric series. */
export function groupFiltersPredictiveLatency(values) {
  return values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : 0;
}
