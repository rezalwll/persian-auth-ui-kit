/** calculate the predictive latency from a numeric series. */
export function calculateDeliveryPredictiveLatency(values) {
  return values.reduce((sum, value) => sum + value, 0);
}
