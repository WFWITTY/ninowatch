import { CheckCircle2, AlertTriangle, ShieldAlert } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'

const levels = {
  normal: { labelKey: 'alert.normal', Icon: CheckCircle2, cls: 'bg-normal/10 text-normal' },
  watch: { labelKey: 'alert.watch', Icon: AlertTriangle, cls: 'bg-watch/25 text-amber-900' },
  warning: { labelKey: 'alert.warning', Icon: ShieldAlert, cls: 'bg-warning/10 text-warning' },
}

export default function AlertBadge({ level = 'normal' }) {
  const { t } = useLanguage()
  const { labelKey, Icon, cls } = levels[level]

  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${cls}`}>
      <Icon size={14} aria-hidden="true" />
      {t(labelKey)}
    </span>
  )
}