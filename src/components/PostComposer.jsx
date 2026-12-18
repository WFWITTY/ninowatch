import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { usePosts } from '../context/PostsContext'
import { regions } from '../data/sampleData'
import { conditionTags, tagKeys } from '../data/communityData'
import { useLanguage } from '../i18n/LanguageContext'
import SignInPrompt from './SignInPrompt'

export default function PostComposer({ onToast }) {
  const { t } = useLanguage()
  const { user } = useAuth()
  const { addPost } = usePosts()
  const [text, setText] = useState('')
  const [location, setLocation] = useState(
    regions.some((r) => r.name === user?.region) ? user.region : regions[0].name
  )
  const [tag, setTag] = useState('Clear')
  const [photoFile, setPhotoFile] = useState(null)
  const [photoPreview, setPhotoPreview] = useState(null)
  const [error, setError] = useState('')
  const [posting, setPosting] = useState(false)

  if (!user) {
    return (
      <section className="rounded-2xl bg-white p-5 shadow-sm">
        <h2 className="text-xl font-semibold">{t('community.shareTitle')}</h2>
        <div className="mt-1">
          <SignInPrompt message={t('community.signInToPost')} next="/community" />
        </div>
      </section>
    )
  }

  function handlePhoto(e) {
    const file = e.target.files[0]
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setError('Please choose an image file.')
      return
    }
    setError('')
    setPhotoFile(file)
    setPhotoPreview(URL.createObjectURL(file))
  }

  function removePhoto() {
    setPhotoFile(null)
    setPhotoPreview(null)
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (text.trim().length < 10) {
      setError(t('community.minChars'))
      return
    }

    setPosting(true)
    const displayName = user.privacy?.firstNameOnly ? user.name.split(' ')[0] : user.name
    const result = await addPost({ name: displayName, location, tag, text: text.trim(), photoFile })
    setPosting(false)

    if (!result.ok) {
      setError(t('community.postError'))
      return
    }

    setText('')
    removePhoto()
    setTag('Clear')
    setError('')
    onToast(t('community.postLive'))
  }

  const fieldClass = 'mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm'

  return (
    <section className="rounded-2xl bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-semibold">{t('community.shareTitle')}</h2>
        <p className="text-xs">{t('community.postingAs', { name: user.name })}</p>
      </div>

      <form onSubmit={handleSubmit} className="mt-4 space-y-4">
        <div>
          <label htmlFor="post-text" className="text-sm font-medium text-ocean">
            {t('community.howIsDay')}
          </label>
          <textarea
            id="post-text"
            rows={3}
            value={text}
            onChange={(e) => setText(e.target.value)}
            aria-invalid={error ? 'true' : 'false'}
            aria-describedby={error ? 'post-error' : undefined}
            placeholder={t('community.placeholder')}
            className={fieldClass}
          />
          {error && (
            <p id="post-error" role="alert" className="mt-1 text-sm text-warning">
              {error}
            </p>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="post-location" className="text-sm font-medium text-ocean">{t('community.location')}</label>
            <select id="post-location" value={location} onChange={(e) => setLocation(e.target.value)} className={fieldClass}>
              {regions.map((r) => (
                <option key={r.id} value={r.name}>{r.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="post-tag" className="text-sm font-medium text-ocean">{t('community.condition')}</label>
            <select id="post-tag" value={tag} onChange={(e) => setTag(e.target.value)} className={fieldClass}>
              {conditionTags.map((tg) => (
                <option key={tg} value={tg}>{t(`tag.${tagKeys[tg]}`)}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="post-photo" className="text-sm font-medium text-ocean">{t('community.photoOptional')}</label>
          <input id="post-photo" type="file" accept="image/*" onChange={handlePhoto} className="mt-1 block text-sm" />
          {photoPreview && (
            <div className="mt-3">
              <img src={photoPreview} alt="Preview of your photo" className="max-h-48 rounded-xl" />
              <button
                type="button"
                onClick={removePhoto}
                className="mt-1 text-sm font-medium text-lagoon hover:underline"
              >
                {t('community.removePhoto')}
              </button>
            </div>
          )}
        </div>

        <button
          type="submit"
          disabled={posting}
          className="rounded-full bg-ocean px-6 py-3 text-sm font-medium text-white hover:bg-lagoon disabled:opacity-60"
        >
          {posting ? t('community.posting') : t('community.postBtn')}
        </button>
      </form>
    </section>
  )
}