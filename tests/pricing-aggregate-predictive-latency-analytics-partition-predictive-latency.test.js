import assert from 'node:assert/strict';
import { partitionAnalyticsPredictiveLatency } from '../src/features/analytics-partition-predictive-latency.js';
export default async function () { assert.equal(await partitionAnalyticsPredictiveLatency([2, 4, 6, 8]), 4); }
