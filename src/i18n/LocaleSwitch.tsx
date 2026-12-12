import { useTranslation } from 'react-i18next';
import { changeLocale, locales } from './config';

/** Language switch for the interface; lessons follow the same setting.
 *  It is shown in the sidebar and the top bar, so each instance names its place. */
export function LocaleSwitch({ label }: { label: string }) {
  const { t, i18n } = useTranslation();
  return <div className="locale-switch" role="group" aria-label={`${t('app.locale.aria')} (${label})`}>
    {locales.map(locale =>
      <button key={locale} type="button" lang={locale} aria-pressed={(i18n.resolvedLanguage ?? i18n.language) === locale} onClick={() => changeLocale(locale)}>
        {t(`app.locale.${locale}`)}
      </button>)}
  </div>;
}
