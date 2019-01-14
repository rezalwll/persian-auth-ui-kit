import assert from 'node:assert/strict';
import { reducePermissionsPersistentLatency } from '../src/features/permissions-reduce-persistent-latency.js';
export default async function () { assert.equal(await reducePermissionsPersistentLatency([2, 4, 6, 8]), 5); }
