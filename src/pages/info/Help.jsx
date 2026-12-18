import { Link } from 'react-router-dom'
import InfoPage, { InfoSection } from '../../components/InfoPage'

const link = 'font-medium text-lagoon hover:underline'

const groups = [
  {
    title: "Getting started",
    items: [
      {
        q: 'What is NiñoWatch?',
        a: 'NiñoWatch helps you understand El Niño, check conditions in your city, read community reports and learn the basics of weather and climate.',
      },
      {
        q: 'Is the weather data real?',
        a: 'No. In this prototype, the numbers, alerts and sample posts are demonstration content, not official forecasts. For real forecasts, use the Nigerian Meteorological Agency (NiMet).',
      },
      {
        q: 'Does it work on my phone?',
        a: 'Yes. NiñoWatch is built for phones and computers. On a phone, you will find the main pages in the tab bar at the bottom of the screen.',
      },
    ],
  },
  {
    title: 'Your account',
    items: [
      {
        q: 'How do I create an account?',
        a: 'Press Sign In at the top of the page, then choose Create an account. You need a name, an email, a city and a password with at least 8 characters, including a letter and a number.',
      },
      {
        q: 'I forgot my password. What do I do?',
        a: 'On the Sign In page, choose Forgot password and enter your email. In this prototype, no email is sent, so the page lets you continue straight to choosing a new password.',
      },
      {
        q: 'How do I change my details or delete my account?',
        a: 'Open your avatar menu at the top and choose Profile. You can edit your name, photo, city and password, change your privacy settings, and delete your account from the Privacy tab.',
      },
    ],
  },
  {
    title: 'Community',
    items: [
      {
        q: 'Who can see my posts?',
        a: 'Posts show your name (or only your first name, if you choose that in your privacy settings) and your city. In this prototype, posts are saved in your own browser, so only you can see the ones you write.',
      },
      {
        q: 'Why did the photo on my post disappear?',
        a: 'In this prototype, photos on posts are not kept after the page is refreshed, because browser storage is too small for them. The text, tag and location are kept.',
      },
      {
        q: 'How do I report a post?',
        a: 'Press Report on the post, choose a reason and send it. In this prototype, reports are not sent to anyone.',
      },
    ],
  },
  {
    title: 'Alerts, Learn and Ask AI',
    items: [
      {
        q: 'How do I get alerts?',
        a: 'Sign in, open the Alerts page and use Alert settings to choose your cities, alert types and delivery. In this prototype, your choices are saved but no real emails or notifications are sent.',
      },
      {
        q: 'Is my lesson progress saved?',
        a: 'Yes. Completed lessons are saved in your browser, so they are still there when you come back on the same device.',
      },
      {
        q: 'Why did the assistant say it could not answer?',
        a: 'The assistant only answers questions about El Niño, weather and climate. In this prototype, it also only has prewritten answers for a few topics. Try one of the suggested questions.',
      },
    ],
  },
]

export default function Help() {
  return (
    <InfoPage title={t('info.help.title')} intro={t('info.help.intro')}>
      {groups.map((group) => (
        <InfoSection key={group.title} title={group.title}>
          <div className="space-y-2">
            {group.items.map((item) => (
              <details key={item.q} className="rounded-xl border border-slate-200 px-4 py-3">
                <summary className="cursor-pointer font-medium text-ocean">{item.q}</summary>
                <p className="mt-2">{item.a}</p>
              </details>
            ))}
          </div>
        </InfoSection>
      ))}

      <InfoSection title="Still need help?">
        <p>
          Ask the <Link to="/ask-ai" className={link}>assistant</Link> about El Niño and weather, or send us a
          message on the <Link to="/contact" className={link}>Contact</Link> page.
        </p>
        <p>In an emergency, do not use this site. Call 112, the national emergency number, or follow your local authorities.</p>
      </InfoSection>
    </InfoPage>
  )
}