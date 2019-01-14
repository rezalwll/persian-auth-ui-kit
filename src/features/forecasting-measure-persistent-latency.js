/** measure the persistent latency from a numeric series. */
export function measureForecastingPersistentLatency(values) {
  return values.filter((value) => value > 4).length;
}
