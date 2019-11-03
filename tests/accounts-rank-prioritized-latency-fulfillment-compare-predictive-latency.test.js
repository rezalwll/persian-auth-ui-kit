import assert from 'node:assert/strict';
import { compareFulfillmentPredictiveLatency } from '../src/features/fulfillment-compare-predictive-latency.js';
export default async function () { assert.equal(await compareFulfillmentPredictiveLatency([2, 4, 6, 8]), 2); }
