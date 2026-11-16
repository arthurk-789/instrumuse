import assert from 'node:assert/strict';
import test from 'node:test';

import { instruments } from '../../data/instruments.js';
import { validateInstruments } from './validateInstruments.js';

test('every canonical recommendation profile passes schema validation', () => {
  assert.equal(validateInstruments(instruments), instruments);
});

test('discovery classes and sound tags are validated against their shared vocabulary', () => {
  const wrongClass = structuredClone(instruments);
  wrongClass[0].discoveryClass = 'guitars';
  assert.throws(() => validateInstruments(wrongClass), /discoveryClass must be a supported/);

  const wrongTags = structuredClone(instruments);
  wrongTags[0].soundCharacters = ['bright-breathy', 'bright-breathy'];
  assert.throws(() => validateInstruments(wrongTags), /soundCharacters must contain unique/);
  wrongTags[0].soundCharacters = ['unrecognized'];
  assert.throws(() => validateInstruments(wrongTags), /soundCharacters must contain unique supported/);
});

test('standard violin and alto saxophone profiles use canonical IDs and acoustic constraints', () => {
  const violin = instruments.find((instrument) => instrument.id === 'violin');
  const saxophone = instruments.find((instrument) => instrument.id === 'saxophone');

  assert.ok(violin);
  assert.ok(saxophone);
  assert.equal(violin.practical.headphoneSupport, false);
  assert.equal(saxophone.practical.headphoneSupport, false);
  assert.ok(violin.practical.portability > saxophone.practical.portability);
  assert.ok(saxophone.practical.startingCost.typical > violin.practical.startingCost.typical);
  for (const instrument of [violin, saxophone]) {
    assert.ok(instrument.musicalRoles.melodicRole > instrument.musicalRoles.harmonicRole);
    assert.ok(instrument.practical.naturalVolume > instrument.practical.volumeControl);
    assert.ok(instrument.goals.accompanyVocals < instrument.goals.performSolo);
  }
});

for (const instrumentId of ['violin', 'saxophone']) {
  test(`${instrumentId} is rejected if required profile fields become malformed`, () => {
    const invalidScore = structuredClone(instruments);
    invalidScore.find((instrument) => instrument.id === instrumentId).genres.classical = NaN;
    assert.throws(() => validateInstruments(invalidScore), /genres\.classical.*between 0 and 1/);

    const missingCategory = structuredClone(instruments);
    delete missingCategory.find((instrument) => instrument.id === instrumentId).beginnerExperience;
    assert.throws(() => validateInstruments(missingCategory), /beginnerExperience is required/);

    const invalidBoolean = structuredClone(instruments);
    invalidBoolean.find((instrument) => instrument.id === instrumentId).practical.headphoneSupport = 0;
    assert.throws(() => validateInstruments(invalidBoolean), /headphoneSupport must be a Boolean/);

    const invalidCost = structuredClone(instruments);
    invalidCost.find((instrument) => instrument.id === instrumentId).practical.startingCost.typical = -1;
    assert.throws(() => validateInstruments(invalidCost), /startingCost\.typical.*nonnegative/);
  });
}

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
