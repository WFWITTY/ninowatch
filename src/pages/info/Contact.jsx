import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle2, AlertTriangle } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { isEmail } from '../../utils/forms'
import InfoPage, { InfoSection } from '../../components/InfoPage'
import Field from '../../components/Field'

const topics = ['General question', 'Report a problem', 'Suggest a feature', 'Report a post or comment']

export default function Contact() {
  const { user } = useAuth()
  const [values, setValues] = useState({
    name: user?.name ?? '',
    email: user?.email ?? '',
    topic: topics[0],
    message: '',
  })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  function change(field, value) {
    setValues({ ...values, [field]: value })
    if (errors[field]) setErrors({ ...errors, [field]: '' })
  }

  function handleSubmit(e) {
    e.preventDefault()
    const found = {}
    if (values.name.trim().length < 2) found.name = 'Enter your name.'
    if (!values.email.trim()) found.email = 'Enter your email address.'
    else if (!isEmail(values.email)) found.email = 'Enter a valid email address, for example name@example.com.'
    if (values.message.trim().length < 10) found.message = 'Please write at least 10 characters so we can help.'

    setErrors(found)
    if (Object.keys(found).length > 0) return
    setSent(true)
  }

  if (sent) {
    return (
      <InfoPage title="Contact">
        <section className="rounded-2xl bg-white p-6 shadow-sm">
          <CheckCircle2 className="text-normal" size={32} aria-hidden="true" />
          <h2 className="mt-3 text-xl font-semibold">Thank you, {values.name.trim()}</h2>
          <p className="mt-2 text-sm">
            We would normally reply to {values.email.trim()} within a few working days.
          </p>
          <div className="mt-4 rounded-xl bg-sand p-4 text-sm">
            <p className="font-semibold text-ocean">Prototype only</p>
            <p className="mt-1">In this version, the message is not sent anywhere.</p>
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              to="/"
              className="rounded-full bg-ocean px-5 py-2 text-sm font-medium text-white hover:bg-lagoon"
            >
              Back to homepage
            </Link>
            <button
              type="button"
              onClick={() => {
                setSent(false)
                setValues({ ...values, message: '' })
              }}
              className="rounded-full border border-ocean px-5 py-2 text-sm font-medium text-ocean hover:bg-ocean hover:text-white"
            >
              Send another message
            </button>
          </div>
        </section>
      </InfoPage>
    )
  }

  return (
    <InfoPage title={t('info.contact.title')} intro="Questions, problems or ideas? We would love to hear from you.">
      <section className="flex gap-3 rounded-2xl border border-warning/40 bg-white p-5">
        <AlertTriangle className="mt-0.5 shrink-0 text-warning" size={20} aria-hidden="true" />
        <p className="text-sm">
          <strong>In an emergency, do not use this form.</strong> Call 112, the national emergency number, or
          contact your local authorities.
        </p>
      </section>

      <InfoSection title="Send a message">
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <Field
            id="contact-name"
            label="Your name"
            autoComplete="name"
            value={values.name}
            onChange={(e) => change('name', e.target.value)}
            error={errors.name}
          />
          <Field
            id="contact-email"
            label="Email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(e) => change('email', e.target.value)}
            error={errors.email}
          />
          <Field
            id="contact-topic"
            label="Topic"
            as="select"
            value={values.topic}
            onChange={(e) => change('topic', e.target.value)}
          >
            {topics.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </Field>
          <Field
            id="contact-message"
            label="Message"
            as="textarea"
            rows={5}
            value={values.message}
            onChange={(e) => change('message', e.target.value)}
            error={errors.message}
          />
          <button
            type="submit"
            className="rounded-full bg-ocean px-6 py-3 text-sm font-medium text-white hover:bg-lagoon"
          >
            Send message
          </button>
        </form>
      </InfoSection>

      <InfoSection title="Other ways to reach us">
        <p>
          Email: hello@ninowatch.example (a placeholder address, to be replaced before launch).
        </p>
        <p>
          You may also find quick answers in the{' '}
          <Link to="/help" className="font-medium text-lagoon hover:underline">Help centre</Link>.
        </p>
      </InfoSection>
    </InfoPage>
  )
}