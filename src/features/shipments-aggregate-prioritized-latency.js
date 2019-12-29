/** aggregate the prioritized latency from a numeric series. */
export function aggregateShipmentsPrioritizedLatency(values) {
  return values.reduce((total, value) => total + (value % 2 === 0 ? 1 : 0), 0);
}
