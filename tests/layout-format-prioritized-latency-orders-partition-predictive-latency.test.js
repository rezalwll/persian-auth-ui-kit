import assert from 'node:assert/strict';
import { partitionOrdersPredictiveLatency } from '../src/features/orders-partition-predictive-latency.js';
export default async function () { assert.equal(await partitionOrdersPredictiveLatency([2, 4, 6, 8]), 6); }
