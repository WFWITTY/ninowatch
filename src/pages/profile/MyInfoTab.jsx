import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { useLanguage } from '../../i18n/LanguageContext'
import { regions } from '../../data/sampleData'
import { passwordProblem } from '../../utils/forms'
import { resizeImage } from '../../utils/image'
import Field from '../../components/Field'
import PasswordField from '../../components/PasswordField'

export default function MyInfoTab({ onToast }) {
  const { t } = useLanguage()
  const { user, updateProfile, changePassword } = useAuth()

  const [name, setName] = useState(user.name)
  const [region, setRegion] = useState(
    regions.some((r) => r.name === user.region) ? user.region : regions[0].name
  )
  const [phone, setPhone] = useState(user.phone || '')
  const [errors, setErrors] = useState({})
  const [photoError, setPhotoError] = useState('')

  const [pw, setPw] = useState({ current: '', next: '', confirm: '' })
  const [pwErrors, setPwErrors] = useState({})

  async function handlePhoto(e) {
    const file = e.target.files[0]
    e.target.value = ''
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setPhotoError(t('myinfo.photoTypeError'))
      return
    }
    if (file.size > 5 * 1024 * 1024) {
      setPhotoError(t('myinfo.photoSizeError'))
      return
    }
    try {
      const photo = await resizeImage(file)
      updateProfile({ photo })
      setPhotoError('')
      onToast(t('myinfo.photoUpdated'))
    } catch {
      setPhotoError(t('myinfo.photoReadError'))
    }
  }

  function removePhoto() {
    updateProfile({ photo: '' })
    onToast(t('myinfo.photoRemoved'))
  }

  function saveInfo(e) {
    e.preventDefault()
    const found = {}
    if (name.trim().length < 2) found.name = t('auth.nameRequired')

    const digits = phone.replace(/\D/g, '')
    if (phone.trim() && (digits.length < 7 || digits.length > 15)) {
      found.phone = t('myinfo.phoneInvalid')
    }

    setErrors(found)
    if (Object.keys(found).length > 0) return

    updateProfile({ name: name.trim(), region, phone: phone.trim() })
    onToast(t('myinfo.profileSaved'))
  }

  async function savePassword(e) {
    e.preventDefault()
    const found = {}
    if (!pw.current) found.current = t('auth.passwordRequired')

    const issue = passwordProblem(pw.next)
    if (issue) found.next = issue

    if (!pw.confirm) found.confirm = t('auth.confirmRequired')
    else if (pw.confirm !== pw.next) found.confirm = t('auth.noMatch')

    if (Object.keys(found).length > 0) {
      setPwErrors(found)
      return
    }

    const result = await changePassword(pw.current, pw.next)
    if (!result.ok) {
      setPwErrors({ current: t('myinfo.currentWrong') })
      return
    }
    setPw({ current: '', next: '', confirm: '' })
    setPwErrors({})
    onToast(t('myinfo.passwordChanged'))
  }

  return (
    <div className="space-y-6">
      <section className="rounded-2xl bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold">{t('myinfo.personalDetails')}</h2>

        <div className="mt-4 flex flex-wrap items-center gap-4">
          <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-full bg-lagoon text-3xl font-semibold text-white">
            {user.photo ? (
              <img src={user.photo} alt="" className="h-full w-full object-cover" />
            ) : (
              user.name.charAt(0).toUpperCase()
            )}
          </div>
          <div>
            <label htmlFor="photo" className="text-sm font-medium text-ocean">
              {t('myinfo.profilePhoto')}
            </label>
            <input id="photo" type="file" accept="image/*" onChange={handlePhoto} className="mt-1 block text-sm" />
            {user.photo && (
              <button
                type="button"
                onClick={removePhoto}
                className="mt-1 text-sm font-medium text-lagoon hover:underline"
              >
                {t('myinfo.removePhoto')}
              </button>
            )}
            {photoError && (
              <p role="alert" className="mt-1 text-sm text-warning">
                {photoError}
              </p>
            )}
          </div>
        </div>

        <form onSubmit={saveInfo} noValidate className="mt-6 space-y-4">
          <Field
            id="info-name"
            label={t('auth.fullName')}
            autoComplete="name"
            value={name}
            onChange={(e) => {
              setName(e.target.value)
              setErrors({ ...errors, name: '' })
            }}
            error={errors.name}
          />

          <Field id="info-email" label={t('auth.email')} value={user.email} readOnly hint={t('myinfo.emailHint')} />

          <Field
            id="info-region"
            label={t('auth.yourCity')}
            as="select"
            value={region}
            onChange={(e) => setRegion(e.target.value)}
            hint={t('auth.cityHint')}
          >
            {regions.map((r) => (
              <option key={r.id} value={r.name}>
                {r.name}
              </option>
            ))}
          </Field>

          <Field
            id="info-phone"
            label={t('myinfo.phone')}
            type="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value)
              setErrors({ ...errors, phone: '' })
            }}
            error={errors.phone}
          />

          <button
            type="submit"
            className="rounded-full bg-ocean px-6 py-3 text-sm font-medium text-white hover:bg-lagoon"
          >
            {t('myinfo.saveChanges')}
          </button>
        </form>
      </section>

      <section className="rounded-2xl bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold">{t('myinfo.changePassword')}</h2>

        <form onSubmit={savePassword} noValidate className="mt-4 space-y-4">
          <PasswordField
            id="pw-current"
            label={t('myinfo.currentPassword')}
            autoComplete="current-password"
            value={pw.current}
            onChange={(e) => {
              setPw({ ...pw, current: e.target.value })
              setPwErrors({ ...pwErrors, current: '' })
            }}
            error={pwErrors.current}
          />
          <PasswordField
            id="pw-new"
            label={t('auth.newPassword')}
            autoComplete="new-password"
            value={pw.next}
            onChange={(e) => {
              setPw({ ...pw, next: e.target.value })
              setPwErrors({ ...pwErrors, next: '' })
            }}
            error={pwErrors.next}
            hint={t('auth.passwordHint')}
            showStrength
          />
          <PasswordField
            id="pw-confirm"
            label={t('auth.confirmNewPassword')}
            autoComplete="new-password"
            value={pw.confirm}
            onChange={(e) => {
              setPw({ ...pw, confirm: e.target.value })
              setPwErrors({ ...pwErrors, confirm: '' })
            }}
            error={pwErrors.confirm}
          />
          <button
            type="submit"
            className="rounded-full bg-ocean px-6 py-3 text-sm font-medium text-white hover:bg-lagoon"
          >
            {t('myinfo.changePasswordBtn')}
          </button>
        </form>
      </section>
    </div>
  )
}