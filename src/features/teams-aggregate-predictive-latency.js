/** aggregate the predictive latency from a numeric series. */
export function aggregateTeamsPredictiveLatency(values) {
  return values.reduce((total, value) => total + (value % 2 === 0 ? 1 : 0), 0);
}
