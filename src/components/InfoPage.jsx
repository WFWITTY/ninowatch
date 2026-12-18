import { useLanguage } from '../i18n/LanguageContext'

export default function InfoPage({ title, intro, updated, children }) {
  const { language, t } = useLanguage()

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <header>
        <h1 className="text-3xl font-semibold">{title}</h1>
        {intro && <p className="mt-2 text-lg">{intro}</p>}
        {updated && <p className="mt-2 text-xs">Last updated: {updated}</p>}
      </header>
      {language !== 'en' && (
        <p className="rounded-xl bg-sand p-3 text-sm">{t('info.translationNote')}</p>
      )}
      {children}
    </div>
  )
}

export function InfoSection({ title, children }) {
  return (
    <section className="rounded-2xl bg-white p-6 shadow-sm">
      <h2 className="text-xl font-semibold">{title}</h2>
      <div className="mt-2 space-y-3 text-sm leading-relaxed">{children}</div>
    </section>
  )
}