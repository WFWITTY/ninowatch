import { ShieldCheck } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'

export default function AuthLayout({ title, subtitle, children, footer }) {
  const { t } = useLanguage()

  return (
    <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-[1fr_280px] md:items-start">
      <section className="rounded-2xl bg-white p-6 shadow-sm md:p-8">
        <h1 className="text-3xl font-semibold">{title}</h1>
        {subtitle && <p className="mt-1 text-sm">{subtitle}</p>}
        <div className="mt-6">{children}</div>
        {footer && <div className="mt-6 border-t border-slate-100 pt-4 text-sm">{footer}</div>}
      </section>

      <aside className="rounded-2xl border border-lagoon/30 bg-white p-5 text-sm">
        <ShieldCheck className="text-lagoon" size={24} aria-hidden="true" />
        <h2 className="mt-2 text-lg font-semibold">{t('trust.title')}</h2>
        <ul className="mt-2 list-disc space-y-2 pl-5">
          <li>{t('trust.1')}</li>
          <li>{t('trust.2')}</li>
          <li>{t('trust.3')}</li>
          <li>{t('trust.4')}</li>
        </ul>
      </aside>
    </div>
  )
}