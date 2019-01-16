/** derive the predictive latency from a numeric series. */
export function deriveAccountsPredictiveLatency(values) {
  return values.reduce((sum, value, position) => sum + value * (position + 1), 0);
}
