import assert from 'node:assert/strict';
import test from 'node:test';

import { instruments } from '../../data/instruments.js';
import { instrumentCatalog } from '../../data/instrumentCatalog.js';
import { instrumentFamiliarization } from '../../data/instrumentFamiliarization.js';
import { instrumentGettingStarted } from '../../data/instrumentGettingStarted.js';
import { getGettingStartedContent } from '../discovery/getGettingStartedContent.js';
import { comparisonSections, getComparisonInstrument } from './comparisonConfig.js';
import {
  formatComparisonLevel,
  formatHeadphoneSupport,
  formatStartingCost,
  formatStrongestGenres,
} from './formatComparisonValue.js';

function rowFor(sectionId, rowId) {
  return comparisonSections.find(({ id }) => id === sectionId).rows.find(({ id }) => id === rowId);
}

test('every canonical instrument has a complete comparison summary using existing copy', () => {
  for (const instrument of instruments) {
    const comparison = getComparisonInstrument(instrument.id);
    const catalog = instrumentCatalog.find(({ id }) => id === instrument.id);
    assert.equal(comparison.id, instrument.id);
    assert.equal(comparison.name, instrument.name);
    assert.equal(comparison.familyLabel, instrumentFamiliarization[instrument.id].family);
    assert.equal(comparison.description, catalog.description);
    assert.deepEqual(comparison.pros, catalog.pros);
    assert.deepEqual(comparison.considerations, catalog.considerations);
    assert.ok(comparison.pros.length >= 2 && comparison.pros.length <= 3);
    assert.ok(comparison.considerations.length > 0);
    assert.ok(comparison.setupGroups.length > 0);
    assert.equal(Object.hasOwn(comparison, 'score'), false);
    assert.equal(Object.hasOwn(comparison, 'matchPercentage'), false);
  }
});

test('comparison exposes every requested category and readable attribute without scoring decimals', () => {
  assert.deepEqual(comparisonSections.map(({ id }) => id), ['practical', 'learning', 'musical', 'lifestyle']);
  assert.deepEqual(comparisonSections.map(({ rows }) => rows.length), [8, 6, 8, 5]);
  for (const section of comparisonSections) {
    assert.equal(new Set(section.rows.map(({ id }) => id)).size, section.rows.length);
    for (const row of section.rows) {
      assert.ok(row.label.length > 0);
      for (const instrument of instruments) {
        const value = row.getValue(getComparisonInstrument(instrument.id));
        assert.equal(typeof value, 'string');
        assert.notEqual(value, 'Not available', `${instrument.id}: ${row.id}`);
        assert.ok(value.length > 0);
        assert.doesNotMatch(value, /\b0\.\d+\b/);
        assert.doesNotMatch(value, /%/);
      }
    }
  }
});

test('normalized levels have predictable boundaries and no exposed numbers', () => {
  for (const [value, label] of [
    [0, 'Very low'], [0.19, 'Very low'], [0.2, 'Low'], [0.39, 'Low'],
    [0.4, 'Moderate'], [0.59, 'Moderate'], [0.6, 'High'], [0.79, 'High'],
    [0.8, 'Very high'], [0.9, 'Very high'], [1, 'Very high'],
  ]) {
    assert.equal(formatComparisonLevel(value), label);
  }
  for (const value of [undefined, null, NaN, Infinity, -0.1, 1.1, '0.9']) {
    assert.equal(formatComparisonLevel(value), 'Not available');
  }
});

test('space, setup complexity, and maintenance invert favorable model values', () => {
  const compactAndSimple = {
    practical: { portability: 1, spaceEfficiency: 1, setupSimplicity: 1, maintenanceSimplicity: 1 },
  };
  const bulkyAndComplex = {
    practical: { portability: 0, spaceEfficiency: 0, setupSimplicity: 0, maintenanceSimplicity: 0 },
  };
  for (const id of ['spaceEfficiency', 'setupSimplicity', 'maintenanceSimplicity']) {
    const row = rowFor('practical', id);
    assert.equal(row.getValue(compactAndSimple), 'Very low');
    assert.equal(row.getValue(bulkyAndComplex), 'Very high');
  }
  assert.equal(rowFor('practical', 'portability').getValue(compactAndSimple), 'Very high');
  assert.equal(rowFor('practical', 'portability').getValue(bulkyAndComplex), 'Very low');
  assert.equal(formatComparisonLevel(1, { inverse: true }), 'Very low');
  assert.equal(formatComparisonLevel(0, { inverse: true }), 'Very high');
  for (const [value, label] of [
    [0.8, 'Low'], [0.6, 'Moderate'], [0.4, 'High'], [0.2, 'Very high'],
  ]) {
    assert.equal(formatComparisonLevel(value, { inverse: true }), label);
  }
});

test('costs are approximate whole USD estimates and headphone support includes setup context', () => {
  assert.equal(formatStartingCost(350), 'About $350');
  assert.equal(formatStartingCost(1000), 'About $1,000');
  assert.equal(formatStartingCost(349.9), 'About $350');
  assert.equal(formatStartingCost(0), 'About $0');
  for (const value of [undefined, null, NaN, Infinity, -1, '', '350']) {
    assert.equal(formatStartingCost(value), 'Not available');
  }
  assert.equal(formatHeadphoneSupport(true), 'Yes, with compatible equipment');
  assert.equal(formatHeadphoneSupport(false), 'No, for the standard acoustic setup');
  assert.equal(formatHeadphoneSupport(undefined), 'Not available');
});

test('genre descriptions use existing labels and at most four strongest genres without mutating input', () => {
  const genres = { rock: 0.5, jazz: 1, classical: 0.9, rnb: 0.8, folkCountry: 0.7, metal: 0.6 };
  const before = structuredClone(genres);
  assert.equal(formatStrongestGenres(genres), 'Jazz · Classical · R&B · Folk / country');
  assert.deepEqual(genres, before);
  assert.equal(formatStrongestGenres({ rnb: 1, funk: 1 }), 'R&B · Funk');
  assert.equal(formatStrongestGenres({ inventedGenre: 1, rock: NaN, jazz: 0 }), 'Not available');
  for (const genres of [undefined, null, '', {}, []]) {
    assert.equal(formatStrongestGenres(genres), 'Not available');
  }
});

test('equipment names reuse the required Get Started lists for every instrument and setup', () => {
  for (const instrument of instruments) {
    const comparison = getComparisonInstrument(instrument.id);
    const preparation = getGettingStartedContent(instrument.id);
    const expectedSetups = preparation.setups.length > 0
      ? preparation.setups.map(({ id, label }) => ({ id, label }))
      : [{ id: 'standard', label: 'Core beginner setup' }];
    assert.deepEqual(comparison.setupGroups.map(({ id, label }) => ({ id, label })), expectedSetups);
    for (const group of comparison.setupGroups) {
      const source = getGettingStartedContent(instrument.id, group.id === 'standard' ? undefined : group.id);
      assert.deepEqual(group.items, source.equipment.essential.map(({ name }) => name));
    }
  }
  const drums = getComparisonInstrument('drums');
  assert.deepEqual(drums.setupGroups.map(({ id }) => id), ['acoustic', 'electronic']);
  assert.notDeepEqual(drums.setupGroups[0].items, drums.setupGroups[1].items);
});

test('unknown identities return null instead of substituting another instrument', () => {
  for (const id of [undefined, null, '', 'not-an-instrument', 'alto-saxophone']) {
    assert.equal(getComparisonInstrument(id), null);
  }
});

test('comparison lookups and rendering values never mutate canonical content', () => {
  const data = { instruments, instrumentCatalog, instrumentFamiliarization, instrumentGettingStarted };
  const before = structuredClone(data);
  for (const instrument of instruments) {
    const comparison = getComparisonInstrument(instrument.id);
    for (const section of comparisonSections) {
      for (const row of section.rows) row.getValue(comparison);
    }
    comparison.pros.pop();
    comparison.considerations.pop();
    comparison.setupGroups[0].items.pop();
  }
  assert.deepEqual(data, before);
});
