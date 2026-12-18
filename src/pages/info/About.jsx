import { Link } from 'react-router-dom'
import InfoPage, { InfoSection } from '../../components/InfoPage'

const link = 'font-medium text-lagoon hover:underline'

export default function About() {

  return (
    <InfoPage
      title="About"
      intro="NiñoWatch helps people in Nigeria understand El Niño, check local conditions and learn from their community before leaving home."
    >
      <InfoSection title="What you can do here">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <Link to="/dashboard" className={link}>Dashboard</Link>: see conditions and a simple go or no go
            guide for your city.
          </li>
          <li>
            <Link to="/map" className={link}>Map</Link>: compare conditions across cities at a glance.
          </li>
          <li>
            <Link to="/alerts" className={link}>Alerts</Link>: read warnings for floods, heat, storms and
            drought, and choose which ones you want to follow.
          </li>
          <li>
            <Link to="/community" className={link}>Community</Link>: read and share how the day looks outside,
            so others can plan before they leave home.
          </li>
          <li>
            <Link to="/learn" className={link}>Learn</Link>: short lessons, quizzes and a glossary in plain
            words.
          </li>
          <li>
            <Link to="/ask-ai" className={link}>Ask AI</Link>: ask questions about El Niño, weather and climate.
          </li>
        </ul>
      </InfoSection>

      <InfoSection title="Why we built it">
        <p>
          Heavy rain, floods and heat affect daily life in Nigeria, from the morning commute to the farm.
          Official forecasts are not always easy to read or to find, and people often learn about conditions
          from neighbours first.
        </p>
        <p>
          NiñoWatch brings clear explanations, local conditions and community reports into one place, in
          simple language, on any phone or computer.
        </p>
      </InfoSection>

      <InfoSection title="A word on El Niño and Nigeria">
        <p>
          El Niño starts in the Pacific Ocean, and its strongest effects are near the Pacific. Its effect on
          Nigeria is weaker and changes from season to season, because the Atlantic Ocean and local
          conditions also play a big part. That is why we always point you to official local forecasts.
        </p>
      </InfoSection>

      <InfoSection title="Where this project stands">
        <p>
          NiñoWatch is currently a prototype. The numbers, alerts and sample posts you see are
          demonstration content, not official forecasts. Read more on the{' '}
          <Link to="/data-sources" className={link}>Data Sources</Link> and{' '}
          <Link to="/disclaimer" className={link}>Disclaimer</Link> pages.
        </p>
        <p>
          Have a question or an idea? <Link to="/contact" className={link}>Get in touch</Link>.
        </p>
      </InfoSection>
    </InfoPage>
  )
}