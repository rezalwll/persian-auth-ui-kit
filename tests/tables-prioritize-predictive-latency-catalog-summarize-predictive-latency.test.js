import assert from 'node:assert/strict';
import { summarizeCatalogPredictiveLatency } from '../src/features/catalog-summarize-predictive-latency.js';
export default async function () { assert.equal(await summarizeCatalogPredictiveLatency([2, 4, 6, 8]), 6); }
