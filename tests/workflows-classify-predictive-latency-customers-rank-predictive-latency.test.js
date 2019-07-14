import assert from 'node:assert/strict';
import { rankCustomersPredictiveLatency } from '../src/features/customers-rank-predictive-latency.js';
export default async function () { assert.equal(await rankCustomersPredictiveLatency([2, 4, 6, 8]), 4); }
