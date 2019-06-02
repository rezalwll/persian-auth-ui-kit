/** format the predictive latency from a numeric series. */
export function formatProductsPredictiveLatency(values) {
  return values.reduce((total, value) => total + (value % 2 === 0 ? 1 : 0), 0);
}
