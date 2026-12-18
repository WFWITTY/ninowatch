import { Link } from 'react-router-dom'
import { AlertTriangle } from 'lucide-react'
import InfoPage, { InfoSection } from '../../components/InfoPage'

const link = 'font-medium text-lagoon hover:underline'

export default function Disclaimer() {


  return (
    <InfoPage
      title="Disclaimer"
      intro="Please read this before you rely on anything you see on NiñoWatch."
      updated="November 2026"
    >
      <section className="flex gap-3 rounded-2xl border border-warning/40 bg-white p-5">
        <AlertTriangle className="mt-0.5 shrink-0 text-warning" size={20} aria-hidden="true" />
        <p className="text-sm">
          <strong>In an emergency, call 112</strong>, the national emergency number, and follow guidance from
          your local authorities. Do not use NiñoWatch to decide what to do in an emergency.
        </p>
      </section>

      <InfoSection title="Not an official forecast">
        <p>
          NiñoWatch is not a weather service and does not issue official forecasts or warnings. Some weather
          numbers are live, but others are still demonstration content, as explained on the{' '}
          <Link to="/data-sources" className={link}>Data Sources</Link> page.
        </p>
      </InfoSection>

      <InfoSection title="Not an emergency service">
        <p>
          NiñoWatch cannot send help, track emergencies or replace official warnings. Messages and reports
          sent through the site are not monitored for emergencies.
        </p>
      </InfoSection>

      <InfoSection title="Community posts">
        <p>
          Posts and comments are personal experiences shared by community members. They may be wrong,
          incomplete or out of date, and they are not official warnings.
        </p>
      </InfoSection>

      <InfoSection title="AI assistant">
        <p>
          The assistant can make mistakes. Its answers are general information, not professional or official
          advice.
        </p>
      </InfoSection>

      <InfoSection title="Health and safety information">
        <p>
          Lessons and tips about heat, floods, dust and health are general guidance. They are not medical
          advice. If you feel unwell, speak to a doctor or visit a health centre.
        </p>
      </InfoSection>

      <InfoSection title="Where to find official information">
        <ul className="list-disc space-y-1 pl-5">
          <li>Weather forecasts and warnings: Nigerian Meteorological Agency (NiMet).</li>
          <li>Flood outlooks: Nigeria Hydrological Services Agency (NIHSA).</li>
          <li>Emergency guidance: National Emergency Management Agency (NEMA) and your state emergency agency.</li>
        </ul>
      </InfoSection>
    </InfoPage>
  )
}