import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { cliCommands, cliScenarios, type CliCommand, type CliScenario } from './commands';
import { englishCliCommands, englishCliScenarios } from './en';

/** German is the source language; English adds an overlay per id, like localizeTracks. */
export function localizeCliGuide(locale: string): { commands: CliCommand[]; scenarios: CliScenario[] } {
  if (locale !== 'en') return { commands: cliCommands, scenarios: cliScenarios };
  return {
    commands: cliCommands.map(entry => ({ ...entry, ...englishCliCommands[entry.id] })),
    scenarios: cliScenarios.map(entry => ({ ...entry, ...englishCliScenarios[entry.id] })),
  };
}

export function useCliGuide() {
  const { i18n } = useTranslation();
  const locale = i18n.resolvedLanguage ?? i18n.language;
  return useMemo(() => localizeCliGuide(locale), [locale]);
}
