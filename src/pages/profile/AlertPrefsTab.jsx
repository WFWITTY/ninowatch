import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { useLanguage } from '../../i18n/LanguageContext'
import { regions } from '../../data/sampleData'
import { alertTypes } from '../../data/alertTypes'
import Switch from '../../components/Switch'

const defaults = {
  regions: ['lagos'],
  types: ['flood', 'storm'],
  delivery: { app: true, email: false, push: false },
}

function toggleItem(list, value) {
  return list.includes(value) ? list.filter((v) => v !== value) : [...list, value]
}

export default function AlertPrefsTab({ onToast }) {
  const { t } = useLanguage()
  const { user, updateProfile } = useAuth()
  const [prefs, setPrefs] = useState(user.alertPrefs ?? defaults)

  function save() {
    updateProfile({ alertPrefs: prefs })
    onToast(t('alertprefs.saved'))
  }

  function setDelivery(key) {
    setPrefs({ ...prefs, delivery: { ...prefs.delivery, [key]: !prefs.delivery[key] } })
  }

  return (
    <section className="rounded-2xl bg-white p-6 shadow-sm">
      <h2 className="text-xl font-semibold">{t('alertprefs.title')}</h2>
      <p className="mt-1 text-sm">{t('alertprefs.text')}</p>

      <div className="mt-6 grid gap-6 md:grid-cols-3">
        <fieldset>
          <legend className="text-sm font-semibold text-ocean">{t('alerts.cities')}</legend>
          <div className="mt-2 space-y-2">
            {regions.map((r) => (
              <label key={r.id} className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={prefs.regions.includes(r.id)}
                  onChange={() => setPrefs({ ...prefs, regions: toggleItem(prefs.regions, r.id) })}
                  className="h-4 w-4 accent-lagoon"
                />
                {r.name}
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="text-sm font-semibold text-ocean">{t('alerts.types')}</legend>
          <div className="mt-2 space-y-2">
            {Object.keys(alertTypes).map((key) => (
              <label key={key} className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={prefs.types.includes(key)}
                  onChange={() => setPrefs({ ...prefs, types: toggleItem(prefs.types, key) })}
                  className="h-4 w-4 accent-lagoon"
                />
                {t(`type.${key}`)}
              </label>
            ))}
          </div>
        </fieldset>

        <div>
          <p className="text-sm font-semibold text-ocean">{t('alerts.delivery')}</p>
          <div className="mt-2 space-y-2">
            <Switch label={t('alerts.deliveryApp')} checked={prefs.delivery.app} onChange={() => setDelivery('app')} />
            <Switch label={t('alerts.deliveryEmail')} checked={prefs.delivery.email} onChange={() => setDelivery('email')} />
            <Switch label={t('alerts.deliveryPush')} checked={prefs.delivery.push} onChange={() => setDelivery('push')} />
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={save}
        className="mt-6 rounded-full bg-ocean px-6 py-3 text-sm font-medium text-white hover:bg-lagoon"
      >
        {t('alertprefs.save')}
      </button>
    </section>
  )
}