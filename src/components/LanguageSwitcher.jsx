import { Globe } from 'lucide-react'
import { languages } from '../i18n/languages'
import { useLanguage } from '../i18n/LanguageContext'

export default function LanguageSwitcher() {
  const { language, changeLanguage, t } = useLanguage()

  return (
    <div className="relative">
      <label htmlFor="language" className="sr-only">
        {t('lang.label')}
      </label>
      <Globe
        size={16}
        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink"
        aria-hidden="true"
      />
      <select
        id="language"
        value={language}
        onChange={(e) => changeLanguage(e.target.value)}
        className="max-w-[8rem] rounded-full border border-slate-300 bg-white py-2 pl-8 pr-2 text-sm"
      >
        {languages.map((l) => (
          <option key={l.code} value={l.code} lang={l.htmlLang}>
            {l.label}
          </option>
        ))}
      </select>
    </div>
  )
}