import { Link } from 'react-router-dom'
import InfoPage, { InfoSection } from '../../components/InfoPage'

const link = 'font-medium text-lagoon hover:underline'

export default function Terms() {


  return (
    <InfoPage
      title="Terms"
      intro="The simple rules for using NiñoWatch."
      updated="November 2026"
    >
      <section className="rounded-2xl border border-lagoon/30 bg-white p-5 text-sm">
        <p className="font-semibold text-ocean">Prototype notice</p>
        <p className="mt-1">
          These terms apply to the NiñoWatch prototype. They will be reviewed and updated before a public
          launch.
        </p>
      </section>

      <InfoSection title="Using NiñoWatch">
        <p>
          By using NiñoWatch, you agree to these terms. NiñoWatch is meant to help people understand weather
          and climate and plan their day. It is not a substitute for official forecasts or emergency services.
          Please read the <Link to="/disclaimer" className={link}>Disclaimer</Link>.
        </p>
      </InfoSection>

      <InfoSection title="Your account">
        <ul className="list-disc space-y-1 pl-5">
          <li>Give accurate details and keep your password private.</li>
          <li>You are responsible for what happens under your account.</li>
          <li>You can delete your account at any time from your profile.</li>
        </ul>
      </InfoSection>

      <InfoSection title="Community posts and comments">
        <p>Posts and comments should help others. When you post, please:</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>Share what you honestly see, and do not spread false or misleading information.</li>
          <li>Be respectful. No harassment, hate or threats.</li>
          <li>Do not share other people&apos;s personal details or photos without permission.</li>
          <li>Do not post spam or advertising.</li>
        </ul>
        <p>
          We may remove content that breaks these rules. Posts are personal experiences, not official
          warnings.
        </p>
      </InfoSection>

      <InfoSection title="The AI assistant">
        <p>
          The assistant gives general information about El Niño, weather and climate, and its answers can be
          wrong. Do not rely on it for decisions that affect your safety.
        </p>
      </InfoSection>

      <InfoSection title="No guarantees">
        <p>
          NiñoWatch is provided as it is, while it is still a prototype. We cannot promise that it will always
          be available, accurate or free of errors.
        </p>
      </InfoSection>

      <InfoSection title="Changes and questions">
        <p>
          Questions? <Link to="/contact" className={link}>Contact us</Link>.
        </p>
      </InfoSection>
    </InfoPage>
  )
}