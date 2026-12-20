import { test } from 'node:test'
import assert from 'node:assert/strict'
import { units } from './amount.mjs'
test('converts a valid user amount to base units', () => {
  assert.equal(units('1.25'), 1250000n)
  assert.equal(units('0.000001'), 1n)
})
test('preserves even the final unit for a large amount', () => {
  assert.equal(units('9007199254.740993'), 9007199254740993n)
})
test('rejects invalid precision instead of silently changing the order', () => {
  assert.throws(() => units('0.0000009'))
})
test('accepts only unsigned plain decimal strings', () => {
  for(const input of ['','-1','1e3',' 2','3.']) assert.throws(()=>units(input))
})
