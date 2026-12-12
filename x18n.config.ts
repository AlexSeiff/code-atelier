import { defineConfig } from '@x18n/core';

// German is the language the lessons are written in, so it is the source locale.
// The locale files hold the interface strings; x18n checks them for missing,
// unused and broken keys. Lesson texts are content, translated in
// src/i18n/curriculum/en and covered by the curriculum tests.
export default defineConfig({
  sourceLocale: 'de',
  presets: ['react-i18next'],
  resources: [{ pattern: 'src/locales/{locale}.json' }],
});
