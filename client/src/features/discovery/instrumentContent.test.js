import assert from 'node:assert/strict';
import test from 'node:test';

import { instruments } from '../../data/instruments.js';
import { instrumentCatalog } from '../../data/instrumentCatalog.js';
import { instrumentFamiliarization } from '../../data/instrumentFamiliarization.js';
import { instrumentGettingStarted } from '../../data/instrumentGettingStarted.js';
import { getGettingStartedContent, getMissingPreparation } from './getGettingStartedContent.js';

const equipmentCategories = ['essential', 'recommended', 'optional'];
const guidanceSections = ['practiceEnvironment', 'setupSteps', 'careAndSafety', 'preparation'];
const idsOf = (items) => items.map(({ id }) => id);

function assertText(value, context) {
  assert.equal(typeof value, 'string', `${context} must be text`);
  assert.ok(value.trim().length > 0, `${context} must not be empty`);
}

function assertItems(items, fields, context) {
  assert.ok(Array.isArray(items), `${context} must be an array`);
  assert.ok(items.length > 0, `${context} must not be empty`);
  for (const item of items) {
    for (const field of fields) assertText(item[field], `${context}.${field}`);
  }
  if (fields.includes('id')) {
    assert.equal(new Set(idsOf(items)).size, items.length, `${context} must have unique IDs`);
  }
}

function preparationSetups(instrumentId) {
  const profile = instrumentGettingStarted[instrumentId];
  return profile.setups ?? [{ id: undefined, ...profile }];
}

test('every canonical instrument has aligned familiarization, catalog, and preparation data', () => {
  const canonicalIds = idsOf(instruments).sort();
  assert.deepEqual(canonicalIds, [
    'acoustic-guitar', 'bass-guitar', 'clarinet', 'drums', 'electric-guitar', 'flute',
    'piano-digital-keyboard', 'saxophone', 'trumpet', 'ukulele', 'violin',
  ]);
  assert.equal(new Set(canonicalIds).size, instruments.length);
  assert.deepEqual(Object.keys(instrumentFamiliarization).sort(), canonicalIds);
  assert.deepEqual(Object.keys(instrumentGettingStarted).sort(), canonicalIds);
  assert.deepEqual(idsOf(instrumentCatalog).sort(), canonicalIds);

  for (const { id, name } of instruments) {
    const familiarization = instrumentFamiliarization[id];
    const catalog = instrumentCatalog.find((instrument) => instrument.id === id);
    assert.equal(familiarization.id, id);
    assert.equal(familiarization.name, name);
    assert.equal(catalog.name, name);
    assertText(catalog.description, `${id} catalog description`);
    for (const section of ['pros', 'considerations']) {
      assert.ok(Array.isArray(catalog[section]) && catalog[section].length > 0);
      for (const item of catalog[section]) assertText(item, `${id} catalog ${section}`);
    }
    const preparation = getGettingStartedContent(id);
    assert.ok(preparation, `${id} must resolve preparation content`);
    assert.equal(preparation.id, id);
    assert.equal(preparation.name, name);
  }
});

for (const { id, name } of instruments) {
  test(`${id} familiarization has complete reusable orientation sections`, () => {
    const content = instrumentFamiliarization[id];
    assertText(content.family, `${id} family`);
    assertText(content.diagramType, `${id} diagram type`);
    for (const field of ['description', 'musicalRole', 'whyChoose']) {
      assertText(content.overview[field], `${id} overview ${field}`);
    }
    assert.ok(Array.isArray(content.overview.commonUses) && content.overview.commonUses.length > 0);
    for (const use of content.overview.commonUses) assertText(use, `${id} common use`);
    assertItems(content.parts, ['id', 'name', 'description'], `${id} parts`);
    assertItems(content.terms, ['term', 'definition'], `${id} terms`);
    assertItems(content.roles, ['name', 'description'], `${id} roles`);
    assertItems(content.concepts, ['name', 'description'], `${id} concepts`);
    assertItems(content.equipment, ['name', 'category', 'description'], `${id} equipment`);
    for (const item of content.equipment) {
      assert.ok(['essential', 'useful', 'optional'].includes(item.category), `${id} equipment category`);
    }
    assert.ok(content.equipment.some((item) => item.category === 'essential'));
    assertText(content.configuration.description, `${id} configuration`);
    assert.ok(Array.isArray(content.configuration.chains), `${id} chains may be an empty array`);
    for (const chain of content.configuration.chains) {
      assertText(chain.label, `${id} chain label`);
      assertItems(chain.items, ['name', 'description'], `${id} chain items`);
    }
    assertItems(content.expectations.ownership, ['name', 'description'], `${id} ownership`);
    assert.ok(Array.isArray(content.expectations.beginnerNotes) && content.expectations.beginnerNotes.length > 0);
    for (const note of content.expectations.beginnerNotes) assertText(note, `${id} beginner note`);
  });

  for (const setup of preparationSetups(id)) {
    const setupLabel = setup.id ? `${id}/${setup.id}` : id;

    test(`${setupLabel} resolves all equipment, guidance, and readiness sections without dropped data`, () => {
      const content = getGettingStartedContent(id, setup.id);
      assert.ok(content, `${setupLabel} must resolve`);
      assert.equal(content.id, id);
      assert.equal(content.name, name);
      assert.equal(content.setupId, setup.id ?? null);
      assertText(content.intro, `${setupLabel} intro`);
      assert.deepEqual(Object.keys(content.equipment).sort(), [...equipmentCategories].sort());
      const allEquipment = [];
      for (const category of equipmentCategories) {
        const items = content.equipment[category];
        assertItems(items, ['id', 'name', 'description'], `${setupLabel} ${category} equipment`);
        assert.equal(items.length, setup.equipment[category].length);
        allEquipment.push(...items);
      }
      assert.equal(new Set(idsOf(allEquipment)).size, allEquipment.length, `${setupLabel} equipment IDs must not overlap categories`);
      for (const section of guidanceSections) {
        assertItems(content[section], ['id', 'title', 'description'], `${setupLabel} ${section}`);
        assert.equal(content[section].length, setup[section].length);
      }
      assertItems(content.readinessChecklist, ['id', 'label'], `${setupLabel} readiness`);
      assert.equal(content.readinessChecklist.length, setup.readinessChecklist.length);
      for (const item of setup.readinessChecklist) {
        assert.equal(typeof item.required, 'boolean', `${setupLabel} readiness must explicitly mark requirements`);
      }
      assert.ok(content.readinessChecklist.some((item) => item.required));
    });

    test(`${setupLabel} only requires essential equipment and required readiness`, () => {
      const content = getGettingStartedContent(id, setup.id);
      const essentialIds = idsOf(content.equipment.essential);
      const requiredIds = idsOf(content.readinessChecklist.filter((item) => item.required));
      assert.deepEqual(getMissingPreparation(content, essentialIds, requiredIds), { equipment: [], readiness: [] });

      const [missingEquipmentId, ...remainingEquipment] = essentialIds;
      const missingEquipment = getMissingPreparation(content, remainingEquipment, requiredIds);
      assert.deepEqual(idsOf(missingEquipment.equipment), [missingEquipmentId]);
      assert.deepEqual(missingEquipment.readiness, []);

      const [missingReadinessId, ...remainingReadiness] = requiredIds;
      const missingReadiness = getMissingPreparation(content, essentialIds, remainingReadiness);
      assert.deepEqual(missingReadiness.equipment, []);
      assert.deepEqual(idsOf(missingReadiness.readiness), [missingReadinessId]);

      const extras = idsOf([...content.equipment.recommended, ...content.equipment.optional]);
      assert.deepEqual(idsOf(getMissingPreparation(content, extras, requiredIds).equipment), essentialIds);
    });
  }
}

test('both drum setups use the same canonical instrument and retain distinct preparation', () => {
  const profile = instrumentGettingStarted.drums;
  assert.deepEqual(idsOf(profile.setups).sort(), ['acoustic', 'electronic']);
  assert.equal(getGettingStartedContent('drums').setupId, profile.setups[0].id);
  const acoustic = getGettingStartedContent('drums', 'acoustic');
  const electronic = getGettingStartedContent('drums', 'electronic');
  assert.equal(acoustic.id, electronic.id);
  assert.notDeepEqual(idsOf(acoustic.equipment.essential), idsOf(electronic.equipment.essential));
  assert.notDeepEqual(idsOf(acoustic.readinessChecklist), idsOf(electronic.readinessChecklist));
});

test('violin shoulder rest stays recommended and does not block readiness', () => {
  const content = getGettingStartedContent('violin');
  assert.ok(content.equipment.recommended.some((item) => item.id === 'shoulder-rest'));
  assert.ok(!content.equipment.essential.some((item) => item.id === 'shoulder-rest'));
  assert.ok(!content.readinessChecklist.some((item) => item.id === 'shoulder-rest' && item.required));
  assert.deepEqual(getMissingPreparation(
    content,
    idsOf(content.equipment.essential),
    idsOf(content.readinessChecklist.filter((item) => item.required)),
  ), { equipment: [], readiness: [] });
});

test('saxophone readiness includes required basic cleaning supplies', () => {
  const content = getGettingStartedContent('saxophone');
  const cleaning = content.readinessChecklist.find((item) => item.id === 'have-cleaning-supplies');
  assert.ok(cleaning);
  assert.equal(cleaning.required, true);
  const missing = getMissingPreparation(
    content,
    idsOf(content.equipment.essential),
    idsOf(content.readinessChecklist.filter((item) => item.id !== cleaning.id)),
  );
  assert.deepEqual(idsOf(missing.readiness), [cleaning.id]);
});

test('new instruments require their basic equipment but not additional accessories', () => {
  const essentialEquipment = {
    ukulele: ['ukulele', 'tuner'],
    flute: ['flute', 'case', 'cleaning-tool'],
    clarinet: ['clarinet', 'mouthpiece', 'ligature', 'reeds', 'case'],
    trumpet: ['trumpet', 'mouthpiece', 'case'],
  };

  for (const [id, essentials] of Object.entries(essentialEquipment)) {
    const content = getGettingStartedContent(id);
    assert.deepEqual(idsOf(content.equipment.essential).sort(), [...essentials].sort());
    const requiredReadiness = idsOf(content.readinessChecklist.filter(({ required }) => required));
    assert.deepEqual(getMissingPreparation(content, essentials, requiredReadiness), { equipment: [], readiness: [] });

    for (const missingId of essentials) {
      const available = essentials.filter((equipmentId) => equipmentId !== missingId);
      assert.deepEqual(idsOf(getMissingPreparation(content, available, requiredReadiness).equipment), [missingId]);
    }
  }
});

test('unknown instruments and drum setup IDs fail safely without fallback to another instrument', () => {
  for (const id of [undefined, null, '', 'unknown', 'alto-sax', '__proto__']) {
    assert.equal(getGettingStartedContent(id), null);
  }
  assert.equal(getGettingStartedContent('drums', 'unknown'), null);
});
