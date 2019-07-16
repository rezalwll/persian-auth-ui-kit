import assert from 'node:assert/strict';
import { calculateDeliveryPredictiveLatency } from '../src/features/delivery-calculate-predictive-latency.js';
export default async function () { assert.equal(await calculateDeliveryPredictiveLatency([2, 4, 6, 8]), 20); }
