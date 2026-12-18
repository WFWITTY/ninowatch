import { Link } from 'react-router-dom'
import InfoPage, { InfoSection } from '../../components/InfoPage'

const link = 'font-medium text-lagoon hover:underline'

const planned = [
  {
    name: 'Nigerian Meteorological Agency (NiMet)',
    gives: 'Daily and seasonal weather forecasts and weather warnings for Nigerian cities.',
  },
  {
    name: 'NOAA Climate Prediction Center',
    gives: 'Regular El Niño and La Niña updates, including the Oceanic Niño Index and sea surface temperature maps.',
  },
  {
    name: 'Nigeria Hydrological Services Agency (NIHSA)',
    gives: 'Flood outlooks and river level information.',
  },
  {
    name: 'National Emergency Management Agency (NEMA)',
    gives: 'Emergency guidance and disaster alerts.',
  },
]

export default function DataSources() {
  return (
    <InfoPage
      title="Data sources"
      intro="Where the information on NiñoWatch comes from, and what is real today."
      updated="November 2026"
    >
      <InfoSection title="What you see today">
        <p>
          In this prototype, all weather numbers, charts, alerts, the 7 day outlook and the starter community
          posts are <strong>demonstration content</strong>. They are written to show how the app works and are
          not connected to any live data or official forecast.
        </p>
        <p>
          Posts and comments you write yourself are saved only in your own browser, and only you can see them
          in this version.
        </p>
      </InfoSection>

      <InfoSection title="Sources we plan to connect">
        <p>
          When NiñoWatch is connected to real data, we plan to use official and scientific sources such as
          these.
        </p>
        <ul className="space-y-3">
          {planned.map((s) => (
            <li key={s.name} className="rounded-xl bg-sand p-4">
              <p className="font-semibold text-ocean">{s.name}</p>
              <p className="mt-1">{s.gives}</p>
            </li>
          ))}
        </ul>
        <p>Listing a source here is a plan, not a claim that it is connected or endorses NiñoWatch.</p>
      </InfoSection>

      <InfoSection title="How we will show data">
        <ul className="list-disc space-y-1 pl-5">
          <li>Every number will show its source and when it was last updated.</li>
          <li>Demonstration content will always be clearly labelled.</li>
          <li>Community posts will always be marked as personal experiences, not official warnings.</li>
        </ul>
      </InfoSection>

      <InfoSection title="Lessons and the AI assistant">
        <p>
          Lessons and glossary entries are written from general public information about El Niño and weather.
          Answers from the assistant in this prototype are prewritten for a small set of topics. Neither should
          be treated as official forecasts or advice. See the{' '}
          <Link to="/disclaimer" className={link}>Disclaimer</Link>.
        </p>
      </InfoSection>
    </InfoPage>
  )
}