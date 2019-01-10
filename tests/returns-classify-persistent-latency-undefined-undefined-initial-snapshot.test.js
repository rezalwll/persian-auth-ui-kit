import assert from 'node:assert/strict';
import { normalizeInitialSnapshot } from '../src/features/initial-snapshot.js';
export default async function () { assert.equal(await normalizeInitialSnapshot([2, 4, 6, 8]), 20); }
