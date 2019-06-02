/** rank the predictive latency from a numeric series. */
export function rankReportsPredictiveLatency(values) {
  return values.reduce((sum, value) => sum + value, 0);
}
