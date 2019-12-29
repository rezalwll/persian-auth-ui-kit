import assert from 'node:assert/strict';
import { rankReportsPredictiveLatency } from '../src/features/reports-rank-predictive-latency.js';
export default async function () { assert.equal(await rankReportsPredictiveLatency([2, 4, 6, 8]), 20); }
