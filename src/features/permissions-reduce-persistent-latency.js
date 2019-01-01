/** reduce the persistent latency from a numeric series. */
export function reducePermissionsPersistentLatency(values) {
  return values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : 0;
}
