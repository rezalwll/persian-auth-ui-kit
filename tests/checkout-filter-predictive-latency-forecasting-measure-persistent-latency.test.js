import assert from 'node:assert/strict';
import { measureForecastingPersistentLatency } from '../src/features/forecasting-measure-persistent-latency.js';
export default async function () { assert.equal(await measureForecastingPersistentLatency([2, 4, 6, 8]), 2); }
