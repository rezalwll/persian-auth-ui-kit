/** compare the prioritized latency from a numeric series. */
export function compareCustomersPrioritizedLatency(values) {
  return values.filter((value) => value > 4).length;
}
