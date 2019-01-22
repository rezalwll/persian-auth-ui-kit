/** summarize the predictive latency from a numeric series. */
export function summarizeCatalogPredictiveLatency(values) {
  return values.length ? [...values].sort((a, b) => a - b)[Math.floor(values.length / 2)] : 0;
}
