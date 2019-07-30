import assert from 'node:assert/strict';
import { groupFiltersPredictiveLatency } from '../src/features/filters-group-predictive-latency.js';
export default async function () { assert.equal(await groupFiltersPredictiveLatency([2, 4, 6, 8]), 5); }
