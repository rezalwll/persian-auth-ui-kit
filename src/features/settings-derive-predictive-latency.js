/** derive the predictive latency from a numeric series. */
export function deriveSettingsPredictiveLatency(values) {
  return values.length ? Math.max(...values) - Math.min(...values) : 0;
}
