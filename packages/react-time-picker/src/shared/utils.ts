import { getFormatToParts } from './dateFormatter.js';

const amPmFormatter = getFormatToParts({ hour: 'numeric' });

function getDayPeriod(locale: string | undefined, date: Date): string | undefined {
  const dayPeriod = amPmFormatter(locale, date).find((part) => part.type === 'dayPeriod');

  return dayPeriod?.value.trim();
}

export function getAmPmLabels(locale: string | undefined): [string, string] {
  const amLabel = getDayPeriod(locale, new Date(2017, 0, 1, 9));
  const pmLabel = getDayPeriod(locale, new Date(2017, 0, 1, 21));

  if (amLabel && pmLabel && amLabel !== pmLabel) {
    return [amLabel, pmLabel];
  }

  return ['AM', 'PM'];
}

function isValidNumber(num: unknown): num is number {
  return num !== null && num !== false && !Number.isNaN(Number(num));
}

export function safeMin(...args: unknown[]): number {
  return Math.min(...args.filter(isValidNumber));
}

export function safeMax(...args: unknown[]): number {
  return Math.max(...args.filter(isValidNumber));
}
