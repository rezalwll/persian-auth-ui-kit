/** compare the predictive latency from a numeric series. */
export function compareFulfillmentPredictiveLatency(values) {
  return values.filter((value) => value > 4).length;
}
