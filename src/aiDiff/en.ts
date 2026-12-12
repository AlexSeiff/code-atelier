import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { diffScenarios, type DiffScenario } from './scenarios';

type ScenarioText = Pick<DiffScenario, 'title' | 'explanation'>;

/** English overlay per scenario id; code rows stay as they are. */
export const englishScenarios: Record<string, ScenarioText> = {
  'js-discount-limit': {
    title: 'Bulk discount',
    explanation: '>= became >. An order with exactly 10 items no longer gets the discount. Renaming to MIN_ITEMS and the comment do not change the result. A test with exactly 10 items would have caught the bug right away.',
  },
  'js-config-catch': {
    title: 'Loading the config',
    explanation: 'If the file is missing or unreadable, .catch() quietly returns an empty object. The program then starts with an empty config instead of reporting the error. config → parsed is only a rename.',
  },
  'ts-retry-default': {
    title: 'Retries',
    explanation: 'The default for retries drops from 3 to 0. Every call without a second argument now tries only once, even though no call site changed. res → response is a pure rename.',
  },
  'ts-age-validation': {
    title: 'Age from the form',
    explanation: 'The check for whole, non-negative numbers was removed. NaN, -3 or 2.5 now pass unchecked. The spaces in Number( input ) are just formatting.',
  },
  'py-shadow-len': {
    title: 'Summarizing words',
    explanation: 'The assignment len = len(cleaned) makes len a local variable throughout the function and hides the built-in len function. That is why this very line raises an UnboundLocalError. The return line only picks up the new names; result → cleaned and count → len are pure renames there.',
  },
  'py-password-length': {
    title: 'Password rule',
    explanation: 'The minimum length drops from 12 to 8 characters. The function looks unchanged, but it now accepts weaker passwords. The docstring and the comment do not change behaviour.',
  },
  'java-port-fallback': {
    title: 'Port from the environment',
    explanation: 'A typo in the configuration no longer produces an error. The catch block swallows the exception and quietly starts on port 8080. The comment and the parameter rename are cosmetic.',
  },
  'java-profile-client': {
    title: 'Registering a user',
    explanation: 'Registration now depends on an external service. If it is unreachable or returns null, registration fails with an exception or a NullPointerException. var instead of String is only notation.',
  },
  'rust-timeout-default': {
    title: 'Timeout',
    explanation: 'If timeout_secs is missing, the program no longer stops with a clear message. unwrap_or_default() quietly uses 0 seconds, so every request times out immediately. The comment is cosmetic.',
  },
  'rust-page-bounds': {
    title: 'Loading page by page',
    explanation: 'The range first..last excludes its end. With - 1 every page holds only 49 instead of 50 entries, and one entry per page goes missing. start/end → first/last is only a rename.',
  },
  'csharp-save-catch': {
    title: 'Saving an order',
    explanation: 'If saving fails, the exception disappears in the empty catch block. The caller believes the order was saved. order → newOrder is only a rename.',
  },
  'csharp-shadow-rate': {
    title: 'Applying a discount',
    explanation: 'The local variable rate hides the field rate. The unchanged return line now calculates with 0 % or 10 % instead of 20 %. The XML comment is cosmetic.',
  },
  'go-ignored-error': {
    title: 'Reading a limit',
    explanation: 'The error from strconv.Atoi is discarded with _. If the input is not a number, n is simply 0, and the program keeps running with a limit of 0. If the number is too large or too small for int, you quietly get the largest or smallest possible value. The new comment is cosmetic.',
  },
  'go-path-input': {
    title: 'Serving a file',
    explanation: 'filepath.Base was dropped. A value like ../../etc/passwd now escapes baseDir, so attackers can read any file. path → fullPath is only a rename.',
  },
  'sql-newsletter-default': {
    title: 'New column',
    explanation: 'With DEFAULT TRUE every existing and new member is subscribed to the newsletter immediately. The comment still claims the opposite but changes nothing.',
  },
  'sql-active-limit': {
    title: 'Active members',
    explanation: 'Two limits moved: if last_login is a DATE column, members who last logged in exactly on 1 January are now missing (with TIMESTAMP, only logins at exactly 00:00:00), and only 10 instead of 100 rows come back. ASC is the default and the comment is cosmetic.',
  },
};

/** German is the source; other locales add an overlay per scenario id, like localizeTracks. */
export function localizeScenarios(scenarios: DiffScenario[], locale: string): DiffScenario[] {
  if (locale !== 'en') return scenarios;
  return scenarios.map(scenario => ({ ...scenario, ...englishScenarios[scenario.id] }));
}

export function useDiffScenarios(language: string): DiffScenario[] {
  const { i18n } = useTranslation();
  const locale = i18n.resolvedLanguage ?? i18n.language;
  return useMemo(() => localizeScenarios(diffScenarios.filter(scenario => scenario.language === language), locale), [language, locale]);
}
