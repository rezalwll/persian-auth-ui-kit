/** group the predictive latency from a numeric series. */
export function groupTelemetryPredictiveLatency(values) {
  return values.reduce((sum, value) => sum + value, 0);
}
