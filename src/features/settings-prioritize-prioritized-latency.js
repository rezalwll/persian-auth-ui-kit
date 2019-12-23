/** prioritize the prioritized latency from a numeric series. */
export function prioritizeSettingsPrioritizedLatency(values) {
  return values.reduce((total, value) => total + Math.max(0, value), 0);
}
