import { describe, expect, it } from 'vitest';

import { escapeRegExp, getAmPmLabels, safeMax, safeMin } from './utils.js';

describe('getAmPmLabels', () => {
  it.each([
    ['en-US', ['AM', 'PM']],
    ['ar-AE', ['ص', 'م']],
    ['ko-KR', ['오전', '오후']],
    // Hours are formatted with non-Latin digits ("९ pm", "下午九時")
    ['hi-IN-u-nu-deva', ['am', 'pm']],
    ['zh-TW-u-nu-hanidec', ['上午', '下午']],
  ])('returns day period labels for %s', (locale, expected) => {
    expect(getAmPmLabels(locale)).toEqual(expected);
  });

  it('returns AM and PM for a locale using 24-hour time', () => {
    expect(getAmPmLabels('de-DE')).toEqual(['AM', 'PM']);
  });
});

describe('escapeRegExp', () => {
  it('escapes characters with a special meaning in regular expressions', () => {
    expect(escapeRegExp('غ.و.')).toBe('غ\\.و\\.');
    expect(escapeRegExp('a+b*c?(d)[e]{f}^g$h|i\\j')).toBe(
      'a\\+b\\*c\\?\\(d\\)\\[e\\]\\{f\\}\\^g\\$h\\|i\\\\j',
    );
  });

  it('returns a pattern that matches the original string literally', () => {
    const label = 'غ.و.';

    expect(new RegExp(escapeRegExp(label)).test(label)).toBe(true);
    expect(new RegExp(escapeRegExp(label)).test('غxوx')).toBe(false);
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
