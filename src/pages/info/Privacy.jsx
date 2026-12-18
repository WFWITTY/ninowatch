import { Link } from 'react-router-dom'
import InfoPage, { InfoSection } from '../../components/InfoPage'

const link = 'font-medium text-lagoon hover:underline'

export default function Privacy() {

  return (
    <InfoPage
      title="Privacy"
      intro="What information NiñoWatch collects, why, and the choices you have."
      updated="November 2026"
    >
      <section className="rounded-2xl border border-lagoon/30 bg-white p-5 text-sm">
        <p className="font-semibold text-ocean">Prototype notice</p>
        <p className="mt-1">
          This page describes how the NiñoWatch prototype works today. It will be reviewed and updated before
          a public launch.
        </p>
      </section>

      <InfoSection title="What we collect">
        <p>When you create an account and use NiñoWatch, you may give us:</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>Your name, email address and city.</li>
          <li>A password.</li>
          <li>An optional phone number and profile photo.</li>
          <li>The posts and comments you write, including any tags and locations you choose.</li>
          <li>Your saved lessons, lesson progress, alert preferences and privacy settings.</li>
        </ul>
      </InfoSection>

      <InfoSection title="Where your information is kept">
        <p>
          Your account, posts and settings are stored securely using Supabase, a hosted database service.
          Passwords are never stored as plain text.
        </p>
      </InfoSection>

      <InfoSection title="How we use it">
        <ul className="list-disc space-y-1 pl-5">
          <li>Your city, to show conditions near you.</li>
          <li>Your name and city, to show who shared a community post or comment and where it comes from.</li>
          <li>Your preferences and progress, to remember your choices.</li>
        </ul>
        <p>We do not sell your information.</p>
      </InfoSection>

      <InfoSection title="What other people can see">
        <p>
          Posts and comments show your name and the city you choose. In your{' '}
          <Link to="/profile?tab=privacy" className={link}>privacy settings</Link>, you can show only your first
          name on new posts and comments. Your email, phone number and password are never shown on posts.
        </p>
      </InfoSection>

      <InfoSection title="Your choices">
        <ul className="list-disc space-y-1 pl-5">
          <li>Edit your name, photo, city and phone number at any time in your profile.</li>
          <li>Download a copy of your data from the Privacy tab of your profile.</li>
          <li>Delete your posts one by one, or delete your whole account from the Privacy tab.</li>
        </ul>
      </InfoSection>

      <InfoSection title="Children">
        <p>NiñoWatch is not directed at children under 13. Younger users should use it with a parent or guardian.</p>
      </InfoSection>

      <InfoSection title="Changes to this policy">
        <p>
          Questions? <Link to="/contact" className={link}>Contact us</Link>.
        </p>
      </InfoSection>
    </InfoPage>
  )
}