import assert from 'node:assert/strict';
import test from 'node:test';

import { instruments } from '../../data/instruments.js';
import { validateInstruments } from './validateInstruments.js';

test('the initial instrument catalog passes schema validation', () => {
  assert.equal(validateInstruments(instruments), instruments);
});

test('duplicate instrument IDs fail clearly', () => {
  const duplicate = structuredClone(instruments[0]);
  assert.throws(() => validateInstruments([...instruments, duplicate]), /duplicates the instrument ID/);
});

test('normalized attributes must stay within 0–1', () => {
  const invalid = structuredClone(instruments);
  invalid[0].practical.portability = 1.2;
  assert.throws(() => validateInstruments(invalid), /practical\.portability.*between 0 and 1/);
});

test('starting costs must be valid dollar amounts and minimum cannot exceed typical', () => {
  const negativeCost = structuredClone(instruments);
  negativeCost[0].practical.startingCost.minimum = -10;
  assert.throws(() => validateInstruments(negativeCost), /startingCost\.minimum.*nonnegative/);

  const invertedCost = structuredClone(instruments);
  invertedCost[0].practical.startingCost.minimum = 600;
  assert.throws(() => validateInstruments(invertedCost), /startingCost\.minimum cannot exceed typical/);
});

test('required capabilities and fields reject malformed values', () => {
  const invalidCapability = structuredClone(instruments);
  invalidCapability[0].practical.headphoneSupport = 'yes';
  assert.throws(() => validateInstruments(invalidCapability), /headphoneSupport must be a Boolean/);

  const missingCategory = structuredClone(instruments);
  delete missingCategory[0].goals;
  assert.throws(() => validateInstruments(missingCategory), /goals is required/);

  const unrecognizedField = structuredClone(instruments);
  unrecognizedField[0].genres.questionOneAnswer = 1;
  assert.throws(() => validateInstruments(unrecognizedField), /not a recognized field/);
});
