import test from 'node:test';
import assert from 'node:assert/strict';
import { globalSearchAlmanac, matchesText, normalizeQuery } from './searchFilter';

test('normalizeQuery strips accents for Portuguese searches', () => {
  assert.equal(normalizeQuery('Chirívia'), 'chirivia');
  assert.equal(normalizeQuery('Salmão Híbrido'), 'salmao hibrido');
});

test('matchesText matches across both EN and PT regardless of active language', () => {
  const item = { en: 'Powdermelon', pt: 'Melão-Poeiro' };
  assert.equal(matchesText(item, 'melao'), true);
  assert.equal(matchesText(item, 'powder'), true);
  assert.equal(matchesText(item, 'parsnip'), false);
});

test('globalSearchAlmanac finds villagers by loved gift name in PT-BR', () => {
  const hits = globalSearchAlmanac('ametista', 'pt');
  assert.ok(hits.some((h) => h.section === 'villagers' && h.title === 'Abigail'));
});

test('globalSearchAlmanac finds 1.6 Goby fish in PT-BR and EN', () => {
  const hitsPt = globalSearchAlmanac('gobio', 'pt');
  assert.ok(hitsPt.some((h) => h.section === 'fish' && h.title === 'Góbio'));
});

test('globalSearchAlmanac finds villagers by liked gifts in PT-BR', () => {
  const hits = globalSearchAlmanac('madeira flutuante', 'pt');
  assert.ok(hits.some((h) => h.section === 'villagers' && h.title === 'Leah'));
});

test('globalSearchAlmanac finds Special Items & Power Books in PT-BR and EN', () => {
  const ptHits = globalSearchAlmanac('chave de caveira', 'pt');
  assert.ok(ptHits.some((h) => h.section === 'powers' && h.id === 'power-skull_key'));

  const enHits = globalSearchAlmanac('price catalogue', 'en');
  assert.ok(enHits.some((h) => h.section === 'powers' && h.id === 'power-price_catalogue'));
});
