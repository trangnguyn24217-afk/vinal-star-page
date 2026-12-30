import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  formatStatValue,
  getHotspotTransformOrigin,
  isHeaderCompact,
  parseStatNumericValue,
  shouldShowBackToTop,
} from './motionLogic';

describe('motionLogic pure helpers', () => {
  it('returns null for placeholder or non-numeric stat values so they never animate', () => {
    assert.equal(parseStatNumericValue('[CẦN ĐIỀN]'), null);
    assert.equal(parseStatNumericValue(''), null);
    assert.equal(parseStatNumericValue('   '), null);
    assert.equal(parseStatNumericValue('Chưa có dữ liệu'), null);
  });

  it('parses real numeric stats with prefixes, suffixes, and Vietnamese thousands grouping', () => {
    const year = parseStatNumericValue('2018');
    assert.deepEqual(year, {
      target: 2018,
      prefix: '',
      suffix: '',
      decimals: 0,
      useDotGrouping: false,
    });

    const dealers = parseStatNumericValue('120+');
    assert.deepEqual(dealers, {
      target: 120,
      prefix: '',
      suffix: '+',
      decimals: 0,
      useDotGrouping: false,
    });

    const customers = parseStatNumericValue('50.000+');
    assert.deepEqual(customers, {
      target: 50000,
      prefix: '',
      suffix: '+',
      decimals: 0,
      useDotGrouping: true,
    });
    assert.equal(formatStatValue(25400, customers!), '25.400+');

    const lines = parseStatNumericValue('3 dòng');
    assert.deepEqual(lines, {
      target: 3,
      prefix: '',
      suffix: ' dòng',
      decimals: 0,
      useDotGrouping: false,
    });
    assert.equal(formatStatValue(3, lines!), '3 dòng');

    const decimal = parseStatNumericValue('99,5%');
    assert.deepEqual(decimal, {
      target: 99.5,
      prefix: '',
      suffix: '%',
      decimals: 1,
      useDotGrouping: false,
    });
    assert.equal(formatStatValue(99.5, decimal!), '99,5%');
  });

  it('clamps hotspot transform origin cleanly between 0% and 100%', () => {
    assert.equal(getHotspotTransformOrigin(28, 42), '28% 42%');
    assert.equal(getHotspotTransformOrigin(-10, 140), '0% 100%');
  });

  it('enforces exact header compact (>80px) and back-to-top (>600px) scroll thresholds', () => {
    assert.equal(isHeaderCompact(80), false);
    assert.equal(isHeaderCompact(81), true);
    assert.equal(shouldShowBackToTop(600), false);
    assert.equal(shouldShowBackToTop(601), true);
  });
});
