import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Download, Trash2 } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { usePosts } from '../../context/PostsContext'
import { useLanguage } from '../../i18n/LanguageContext'
import Switch from '../../components/Switch'
import ConfirmDialog from '../../components/ConfirmDialog'

export default function PrivacyTab({ onToast }) {
  const { t } = useLanguage()
  const { user, updateProfile, deleteAccount } = useAuth()
  const { posts } = usePosts()
  const navigate = useNavigate()

  const [settings, setSettings] = useState({
    firstNameOnly: false,
    productEmails: false,
    ...user.privacy,
  })
  const [confirming, setConfirming] = useState(false)

  function save() {
    updateProfile({ privacy: settings })
    onToast(t('privacy.savedPrivacy'))
  }

  function downloadData() {
    const data = {
      exportedAt: new Date().toISOString(),
      profile: { ...user, photo: user.photo ? '(profile photo not included)' : '' },
      posts: posts.filter((p) => p.authorId === user.id).map((p) => ({ ...p, photo: null })),
    }
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'ninowatch-my-data.json'
    link.click()
    URL.revokeObjectURL(url)
    onToast(t('privacy.downloaded'))
  }

  async function handleDelete() {
    await deleteAccount()
    navigate('/')
  }

  return (
    <div className="space-y-6">
      <section className="rounded-2xl bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold">{t('privacy.title')}</h2>
        <p className="mt-1 text-sm">{t('privacy.text')}</p>

        <div className="mt-4 space-y-3">
          <Switch
            label={t('privacy.firstNameOnly')}
            description={t('privacy.firstNameOnlyDesc')}
            checked={settings.firstNameOnly}
            onChange={() => setSettings({ ...settings, firstNameOnly: !settings.firstNameOnly })}
          />
          <Switch
            label={t('privacy.newsEmails')}
            description={t('privacy.newsEmailsDesc')}
            checked={settings.productEmails}
            onChange={() => setSettings({ ...settings, productEmails: !settings.productEmails })}
          />
        </div>

        <button
          type="button"
          onClick={save}
          className="mt-5 rounded-full bg-ocean px-6 py-3 text-sm font-medium text-white hover:bg-lagoon"
        >
          {t('privacy.savePrivacy')}
        </button>
      </section>

      <section className="rounded-2xl bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold">{t('privacy.yourData')}</h2>
        <p className="mt-1 text-sm">{t('privacy.yourDataText')}</p>
        <button
          type="button"
          onClick={downloadData}
          className="mt-4 inline-flex items-center gap-2 rounded-full border border-ocean px-5 py-2 text-sm font-medium text-ocean transition hover:bg-ocean hover:text-white"
        >
          <Download size={16} aria-hidden="true" />
          {t('privacy.download')}
        </button>
      </section>

      <section className="rounded-2xl border border-warning/40 bg-white p-6">
        <h2 className="text-xl font-semibold">{t('privacy.deleteTitle')}</h2>
        <p className="mt-1 text-sm">{t('privacy.deleteText')}</p>
        <button
          type="button"
          onClick={() => setConfirming(true)}
          className="mt-4 inline-flex items-center gap-2 rounded-full border border-warning px-5 py-2 text-sm font-medium text-warning transition hover:bg-warning hover:text-white"
        >
          <Trash2 size={16} aria-hidden="true" />
          {t('privacy.deleteBtn')}
        </button>
      </section>

      {confirming && (
        <ConfirmDialog
          title={t('privacy.deleteConfirmTitle')}
          message={t('privacy.deleteConfirmText')}
          confirmLabel={t('privacy.deleteConfirmBtn')}
          onConfirm={handleDelete}
          onCancel={() => setConfirming(false)}
        />
      )}
    </div>
  )
}