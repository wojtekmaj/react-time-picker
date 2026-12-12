import getUserLocale from 'get-user-locale';

const formatterCache = new Map();

function getDateTimeFormat(
  locale: string | undefined,
  options: Intl.DateTimeFormatOptions,
): Intl.DateTimeFormat {
  const localeWithDefault = locale || getUserLocale();

  if (!formatterCache.has(localeWithDefault)) {
    formatterCache.set(localeWithDefault, new Map());
  }

  const formatterCacheLocale = formatterCache.get(localeWithDefault);

  if (!formatterCacheLocale.has(options)) {
    formatterCacheLocale.set(
      options,
      new Intl.DateTimeFormat(localeWithDefault || undefined, options),
    );
  }

  return formatterCacheLocale.get(options);
}

export function getFormatter(
  options: Intl.DateTimeFormatOptions,
): (locale: string | undefined, date: Date) => string {
  return function formatter(locale: string | undefined, date: Date): string {
    return getDateTimeFormat(locale, options).format(date);
  };
}

export function getPartsFormatter(
  options: Intl.DateTimeFormatOptions,
): (locale: string | undefined, date: Date) => Intl.DateTimeFormatPart[] {
  return function partsFormatter(
    locale: string | undefined,
    date: Date,
  ): Intl.DateTimeFormatPart[] {
    return getDateTimeFormat(locale, options).formatToParts(date);
  };
}

const numberFormatterCache = new Map();

export function getNumberFormatter(
  options: Intl.NumberFormatOptions,
): (locale: string | undefined, number: number) => string {
  return (locale: string | undefined, number: number): string => {
    const localeWithDefault = locale || getUserLocale();

    if (!numberFormatterCache.has(localeWithDefault)) {
      numberFormatterCache.set(localeWithDefault, new Map());
    }

    const numberFormatterCacheLocale = numberFormatterCache.get(localeWithDefault);

    if (!numberFormatterCacheLocale.has(options)) {
      const formatter = new Intl.NumberFormat(localeWithDefault || undefined, options);

      numberFormatterCacheLocale.set(options, formatter.format.bind(formatter));
    }

    return numberFormatterCacheLocale.get(options)(number);
  };
}
