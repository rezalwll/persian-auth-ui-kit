/** normalize the predictive latency from a numeric series. */
export function normalizeShipmentsPredictiveLatency(values) {
  return values.reduce((sum, value, position) => sum + value * (position + 1), 0);
}
