import { getPartsFormatter } from './dateFormatter.js';

const amPmFormatter = getPartsFormatter({ hour: 'numeric' });

function getDayPeriod(locale: string | undefined, date: Date): string | undefined {
  const dayPeriod = amPmFormatter(locale, date).find((part) => part.type === 'dayPeriod');

  return dayPeriod?.value.trim();
}

export function getAmPmLabels(locale: string | undefined): [string, string] {
  const amLabel = getDayPeriod(locale, new Date(2017, 0, 1, 9));
  const pmLabel = getDayPeriod(locale, new Date(2017, 0, 1, 21));

  // If there is no day period, this locale is not using 12-hour time
  if (amLabel && pmLabel && amLabel !== pmLabel) {
    return [amLabel, pmLabel];
  }

  // Fallback
  return ['AM', 'PM'];
}

export function escapeRegExp(string: string): string {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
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
