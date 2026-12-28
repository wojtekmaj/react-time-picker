import { describe, expect, it } from 'vitest';

import { getAmPmLabels, safeMax, safeMin } from './utils.js';

describe('getAmPmLabels', () => {
  it.each`
    locale                  | am        | pm
    ${'en-US'}              | ${'AM'}   | ${'PM'}
    ${'ar-EG'}              | ${'ص'}    | ${'م'}
    ${'ko-KR'}              | ${'오전'} | ${'오후'}
    ${'hi-IN-u-nu-deva'}    | ${'am'}   | ${'pm'}
    ${'zh-TW-u-nu-hanidec'} | ${'上午'} | ${'下午'}
  `('returns day period labels for $locale', ({ locale, am, pm }) => {
    expect(getAmPmLabels(locale)).toEqual([am, pm]);
  });

  it('returns AM and PM for a locale using 24-hour time', () => {
    expect(getAmPmLabels('de-DE')).toEqual(['AM', 'PM']);
  });
});

describe('safeMin', () => {
  it('returns Infinity given no values', () => {
    const result = safeMin();

    expect(result).toBe(Number.POSITIVE_INFINITY);
  });

  it('returns the smallest value given valid numbers', () => {
    const result = safeMin(3, 4, 5);

    expect(result).toBe(3);
  });

  it('returns the smallest value given valid numbers with zero', () => {
    const result = safeMin(0, 1, 2);

    expect(result).toBe(0);
  });

  it('returns the smallest value given valid number and null', () => {
    const result = safeMin(1, 2, null);

    expect(result).toBe(1);
  });

  it('returns the smallest value given valid number and undefined', () => {
    const result = safeMin(1, 2, undefined);

    expect(result).toBe(1);
  });

  it('returns the smallest value given valid numbers as strings', () => {
    const result = safeMin('1', '2');

    expect(result).toBe(1);
  });
});

describe('safeMax', () => {
  it('returns -Infinity given no values', () => {
    const result = safeMax();

    expect(result).toBe(Number.NEGATIVE_INFINITY);
  });

  it('returns the largest value given valid numbers', () => {
    const result = safeMax(3, 4, 5);

    expect(result).toBe(5);
  });

  it('returns the largest value given valid numbers with zero', () => {
    const result = safeMax(-2, -1, 0);

    expect(result).toBe(0);
  });

  it('returns the largest value given valid number and null', () => {
    const result = safeMax(3, 4, null);

    expect(result).toBe(4);
  });

  it('returns the largest value given valid number and undefined', () => {
    const result = safeMax(3, 4, undefined);

    expect(result).toBe(4);
  });

  it('returns the largest value given valid numbers as strings', () => {
    const result = safeMax('3', '4');

    expect(result).toBe(4);
  });
});
