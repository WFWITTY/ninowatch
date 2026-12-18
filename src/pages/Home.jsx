import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  MapPin,
  Thermometer,
  CloudRain,
  Waves,
  Bell,
  LayoutDashboard,
  Map as MapIcon,
  Users,
  BookOpen,
  Sparkles,
  Info,
} from 'lucide-react'
import { regions } from '../data/sampleData'
import { lessons } from '../data/lessonsData'
import { useLanguage } from '../i18n/LanguageContext'
import { usePosts } from '../context/PostsContext'
import AlertBadge from '../components/AlertBadge'
import StatTile from '../components/StatTile'
import PostCard from '../components/PostCard'
import LessonCard from '../components/LessonCard'
import WearStrip from '../components/WearStrip'

const features = [
  { to: '/dashboard', titleKey: 'nav.dashboard', textKey: 'feature.dashboard', Icon: LayoutDashboard },
  { to: '/map', titleKey: 'nav.map', textKey: 'feature.map', Icon: MapIcon },
  { to: '/alerts', titleKey: 'nav.alerts', textKey: 'feature.alerts', Icon: Bell },
  { to: '/community', titleKey: 'nav.community', textKey: 'feature.community', Icon: Users },
  { to: '/learn', titleKey: 'nav.learn', textKey: 'feature.learn', Icon: BookOpen },
  { to: '/ask-ai', titleKey: 'ask.button', textKey: 'feature.ask', Icon: Sparkles },
]

export default function Home() {
  const { t } = useLanguage()
  const [regionId, setRegionId] = useState(regions[0].id)
  const region = regions.find((r) => r.id === regionId)
  const { posts } = usePosts()

  return (
    <div className="space-y-14">
      {/* Hero */}
      <section className="grid items-center gap-8 md:grid-cols-2">
        <div>
          <h1 className="text-4xl font-semibold leading-tight md:text-5xl">{t('home.headline')}</h1>
          <p className="mt-4 text-lg">{t('home.subtext')}</p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/dashboard"
              className="rounded-full bg-ocean px-6 py-3 text-sm font-medium text-white transition hover:bg-lagoon"
            >
              {t('home.openDashboard')}
            </Link>
            <Link
              to="/ask-ai"
              className="rounded-full border border-ocean px-6 py-3 text-sm font-medium text-ocean transition hover:bg-ocean hover:text-white"
            >
              {t('home.askTheAi')}
            </Link>
          </div>

          <div className="mt-8">
            <label htmlFor="region" className="flex items-center gap-1 text-sm font-medium text-ocean">
              <MapPin size={16} aria-hidden="true" />
              {t('home.chooseCity')}
            </label>
            <select
              id="region"
              value={regionId}
              onChange={(e) => setRegionId(e.target.value)}
              className="mt-2 w-full max-w-xs rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm"
            >
              {regions.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="rounded-3xl bg-white p-6 shadow-sm">
          <p className="text-sm font-medium">{t('home.statusLabel')}</p>
          <h2 className="mt-1 text-2xl font-semibold">{region.name}</h2>
          <div className="mt-3">
            <AlertBadge level={region.level} />
          </div>
          <p className="mt-4">{t(`summary.${region.id}`)}</p>
          <Link to="/dashboard" className="mt-4 inline-block text-sm font-medium text-lagoon hover:underline">
            {t('home.seeDetails')}
          </Link>
        </div>
      </section>

      {/* Today at a glance */}
      <section>
        <h2 className="text-2xl font-semibold">{t('home.glance')}</h2>
        <p className="mt-1 text-sm">{t('home.demoFor', { city: region.name })}</p>
        <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4">
          <StatTile Icon={Waves} label={t('stat.sst')} value={region.sst} />
          <StatTile Icon={CloudRain} label={t('stat.rain')} value={region.rainfall} />
          <StatTile Icon={Thermometer} label={t('stat.temp')} value={region.temp} />
          <StatTile Icon={Bell} label={t('stat.alerts')} value={region.alerts} />
        </div>
      </section>

      <WearStrip region={region} />

      {/* What is El Nino */}
      <section className="grid items-center gap-8 rounded-3xl bg-white p-6 shadow-sm md:grid-cols-2 md:p-8">
        <div>
          <h2 className="text-2xl font-semibold">{t('home.whatIs')}</h2>
          <p className="mt-3">{t('home.whatIs1')}</p>
          <p className="mt-3">{t('home.whatIs2')}</p>
          <Link to="/learn" className="mt-4 inline-block text-sm font-medium text-lagoon hover:underline">
            {t('home.learnMore')}
          </Link>
        </div>

        <svg
          viewBox="0 0 400 200"
          role="img"
          aria-label={t('home.svgAria')}
          className="w-full rounded-2xl"
        >
          <rect width="400" height="200" fill="#0B3C5D" />
          <rect y="60" width="400" height="140" fill="#1D8FA3" />
          <ellipse cx="300" cy="125" rx="95" ry="42" fill="#F28C38" opacity="0.8" />
          <path
            d="M0 60 Q 25 45 50 60 T 100 60 T 150 60 T 200 60 T 250 60 T 300 60 T 350 60 T 400 60"
            stroke="white"
            strokeWidth="3"
            fill="none"
            opacity="0.6"
          />
          <text x="75" y="130" textAnchor="middle" fill="white" fontSize="14" fontFamily="Inter">
            {t('home.svgCool')}
          </text>
          <text x="300" y="130" textAnchor="middle" fill="white" fontSize="14" fontFamily="Inter">
            {t('home.svgWarm')}
          </text>
          <text x="200" y="185" textAnchor="middle" fill="white" fontSize="12" fontFamily="Inter">
            {t('home.svgCaption')}
          </text>
        </svg>
      </section>

      {/* Feature cards */}
      <section>
        <h2 className="text-2xl font-semibold">{t('home.everything')}</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ to, titleKey, textKey, Icon }) => (
            <Link
              key={to}
              to={to}
              className="rounded-2xl bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <Icon className="text-sun" size={26} aria-hidden="true" />
              <h3 className="mt-3 text-lg font-semibold">{t(titleKey)}</h3>
              <p className="mt-1 text-sm">{t(textKey)}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Community preview */}
      <section>
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-2xl font-semibold">{t('home.peopleSaying')}</h2>
          <Link to="/community" className="text-sm font-medium text-lagoon hover:underline">
            {t('home.seeOthers')}
          </Link>
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {posts.slice(0, 3).map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </section>

      {/* Learn preview */}
      <section>
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-2xl font-semibold">{t('home.startLearning')}</h2>
          <Link to="/learn" className="text-sm font-medium text-lagoon hover:underline">
            {t('home.allLessons')}
          </Link>
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {lessons.slice(0, 3).map((lesson) => (
            <LessonCard key={lesson.id} lesson={lesson} />
          ))}
        </div>
      </section>

      {/* Trust note */}
      <section className="flex gap-3 rounded-2xl border border-lagoon/30 bg-white p-5">
        <Info className="mt-0.5 shrink-0 text-lagoon" size={20} aria-hidden="true" />
        <p className="text-sm">{t('home.trust')}</p>
      </section>
    </div>
  )
}