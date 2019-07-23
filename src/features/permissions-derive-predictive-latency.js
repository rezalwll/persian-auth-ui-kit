/** derive the predictive latency from a numeric series. */
export function derivePermissionsPredictiveLatency(values) {
  return values.reduce((sum, value, position) => sum + value * (position + 1), 0);
}
