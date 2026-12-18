import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { MapContainer, TileLayer, CircleMarker, Popup, Tooltip, useMap } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import { Search, LocateFixed, SlidersHorizontal } from 'lucide-react'
import { regions, regionCoords } from '../data/sampleData'
import { usePosts } from '../context/PostsContext'
import { useLiveWeather } from '../hooks/useLiveWeather'
import { useLanguage } from '../i18n/LanguageContext'
import AlertBadge from '../components/AlertBadge'

const levelColors = { normal: '#2E8B57', watch: '#F2B134', warning: '#D64545' }

function FlyTo({ target }) {
  const map = useMap()
  useEffect(() => {
    if (target) map.flyTo(target.center, target.zoom, { duration: 1 })
  }, [target, map])
  return null
}

function CityMarker({ region, layers, t }) {
  const [lat, lon] = regionCoords[region.id]
  const { data: live } = useLiveWeather(lat, lon)

  const parts = []
  if (layers.temp) parts.push(live ? `${live.temp}` : '...')
  if (layers.rain) parts.push(live ? `${live.rainToday} mm` : '...')
  if (layers.alerts) parts.push(`${region.alerts} ${t('map.alertsDemo').split(' ')[0].toLowerCase()}`)
  const label = parts.join(' · ')

  return (
    <CircleMarker
      center={[lat, lon]}
      radius={20}
      pathOptions={{ color: '#ffffff', weight: 3, fillColor: levelColors[region.level], fillOpacity: 0.8 }}
    >
      {label && (
        <Tooltip permanent direction="top" offset={[0, -18]}>
          {label}
        </Tooltip>
      )}
      <Popup>
        <div className="space-y-1 text-sm">
          <div className="font-semibold">{region.name}</div>
          <AlertBadge level={region.level} />
          {live ? (
            <>
              <div>{t('map.tempLive')}: {live.temp}</div>
              <div>{t('map.rainLive')}: {live.rainToday} mm</div>
            </>
          ) : (
            <div>{t('map.loading')}</div>
          )}
          <div>{t('map.alertsDemo')}: {region.alerts}</div>
          <Link to={`/dashboard?region=${region.id}`} className="font-medium text-lagoon underline">
            {t('map.viewDetails')}
          </Link>
        </div>
      </Popup>
    </CircleMarker>
  )
}

export default function MapPage() {
  const { t } = useLanguage()
  const { posts } = usePosts()
  const [layers, setLayers] = useState({ temp: true, rain: false, alerts: true, reports: true })
  const [levelFilter, setLevelFilter] = useState('all')
  const [query, setQuery] = useState('')
  const [target, setTarget] = useState(null)
  const [myLocation, setMyLocation] = useState(null)
  const [message, setMessage] = useState('')
  const [showPanel, setShowPanel] = useState(false)

  const layerOptions = [
    { key: 'temp', label: t('map.layerTemp') },
    { key: 'rain', label: t('map.layerRain') },
    { key: 'alerts', label: t('map.layerAlerts') },
    { key: 'reports', label: t('map.layerReports') },
  ]

  const visibleRegions = regions.filter(
    (r) =>
      (levelFilter === 'all' || r.level === levelFilter) &&
      r.name.toLowerCase().includes(query.trim().toLowerCase())
  )

  const reports = layers.reports
    ? posts
        .slice(0, 12)
        .map((post) => {
          const region = regions.find((r) => r.name === post.location)
          if (!region) return null
          const [lat, lon] = regionCoords[region.id]
          return { ...post, position: [lat + Math.sin(post.id) * 0.35, lon + Math.cos(post.id) * 0.35] }
        })
        .filter(Boolean)
    : []

  const visibleReports = reports.filter((p) => visibleRegions.some((r) => r.name === p.location))

  function toggleLayer(key) {
    setLayers({ ...layers, [key]: !layers[key] })
  }

  function flyToRegion(region) {
    setTarget({ center: regionCoords[region.id], zoom: 8 })
  }

  function handleSearch(e) {
    e.preventDefault()
    if (visibleRegions.length > 0) {
      flyToRegion(visibleRegions[0])
      setMessage('')
    } else {
      setMessage(t('map.noCity'))
    }
  }

  function locateMe() {
    if (!navigator.geolocation) {
      setMessage(t('map.noGeo'))
      return
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const center = [pos.coords.latitude, pos.coords.longitude]
        setMyLocation(center)
        setTarget({ center, zoom: 9 })
        setMessage('')
      },
      () => setMessage(t('map.noLocation'))
    )
  }

  function clearFilters() {
    setQuery('')
    setLevelFilter('all')
    setMessage('')
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold">{t('map.title')}</h1>
        <p className="mt-1 text-sm">{t('map.subtitle')}</p>
      </div>

      <button
        type="button"
        onClick={() => setShowPanel(!showPanel)}
        aria-expanded={showPanel}
        className="flex items-center gap-2 rounded-full border border-ocean px-4 py-2 text-sm font-medium text-ocean md:hidden"
      >
        <SlidersHorizontal size={16} aria-hidden="true" />
        {showPanel ? t('map.hideFilters') : t('map.showFilters')}
      </button>

      <div className="grid gap-6 md:grid-cols-[320px_1fr]">
        <div className="isolate">
          <MapContainer
            center={[9, 8]}
            zoom={6}
            scrollWheelZoom={false}
            className="h-[55vh] w-full rounded-2xl shadow-sm md:h-[620px]"
          >
            <TileLayer
              attribution="&copy; OpenStreetMap contributors"
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <FlyTo target={target} />

            {visibleRegions.map((region) => (
              <CityMarker key={region.id} region={region} layers={layers} t={t} />
            ))}

            {visibleReports.map((post) => (
              <CircleMarker
                key={post.id}
                center={post.position}
                radius={7}
                pathOptions={{ color: '#ffffff', weight: 2, fillColor: '#0B3C5D', fillOpacity: 1 }}
              >
                <Popup>
                  <div className="space-y-1 text-sm">
                    <div className="font-semibold">
                      {post.name} · {post.tag}
                    </div>
                    <div>{post.text.slice(0, 90)}...</div>
                    <Link to="/community" className="font-medium text-lagoon underline">
                      {t('map.openCommunity')}
                    </Link>
                  </div>
                </Popup>
              </CircleMarker>
            ))}

            {myLocation && (
              <CircleMarker
                center={myLocation}
                radius={9}
                pathOptions={{ color: '#ffffff', weight: 3, fillColor: '#1D8FA3', fillOpacity: 1 }}
              >
                <Tooltip permanent direction="top">
                  You are here
                </Tooltip>
              </CircleMarker>
            )}
          </MapContainer>

          <div className="mt-4 rounded-2xl bg-white p-4 shadow-sm">
            <p className="text-sm font-semibold text-ocean">{t('map.legend')}</p>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <AlertBadge level="normal" />
              <AlertBadge level="watch" />
              <AlertBadge level="warning" />
            </div>
            <p className="mt-2 text-xs">{t('map.legendText')}</p>
          </div>
        </div>

        <aside className={`${showPanel ? 'block' : 'hidden'} space-y-5 md:order-first md:block`}>
          <form onSubmit={handleSearch} className="rounded-2xl bg-white p-4 shadow-sm">
            <label htmlFor="map-search" className="text-sm font-medium text-ocean">
              {t('map.searchLabel')}
            </label>
            <div className="mt-2 flex gap-2">
              <input
                id="map-search"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t('map.searchPlaceholder')}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
              <button
                type="submit"
                aria-label="Search"
                className="rounded-xl bg-ocean px-3 text-white hover:bg-lagoon"
              >
                <Search size={18} aria-hidden="true" />
              </button>
            </div>
            <button
              type="button"
              onClick={locateMe}
              className="mt-3 flex items-center gap-2 text-sm font-medium text-lagoon hover:underline"
            >
              <LocateFixed size={16} aria-hidden="true" />
              {t('map.useLocation')}
            </button>
            {message && (
              <p role="status" className="mt-2 text-sm text-warning">
                {message}
              </p>
            )}
          </form>

          <div className="rounded-2xl bg-white p-4 shadow-sm">
           <p className="text-sm font-semibold text-ocean">{t('map.layers')}</p>
            <div className="mt-2 space-y-2">
              {layerOptions.map((layer) => (
                <label key={layer.key} className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={layers[layer.key]}
                    onChange={() => toggleLayer(layer.key)}
                    className="h-4 w-4 accent-lagoon"
                  />
                  {layer.label}
                </label>
              ))}
            </div>

            <label htmlFor="level-filter" className="mt-4 block text-sm font-semibold text-ocean">
              {t('map.levelDemo')}
            </label>
            <select
              id="level-filter"
              value={levelFilter}
              onChange={(e) => setLevelFilter(e.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            >
              <option value="all">{t('map.allLevels')}</option>
              <option value="normal">{t('alert.normal')}</option>
              <option value="watch">{t('alert.watch')}</option>
              <option value="warning">{t('alert.warning')}</option>
            </select>

            <button
              type="button"
              onClick={clearFilters}
              className="mt-3 text-sm font-medium text-lagoon hover:underline"
            >
              {t('map.clearFilters')}
            </button>
          </div>

          <div className="rounded-2xl bg-white p-4 shadow-sm">
            <p className="text-sm font-semibold text-ocean">
              {t('map.cities', { shown: visibleRegions.length, total: regions.length })}
            </p>
            {visibleRegions.length === 0 && (
              <p className="mt-2 text-sm">{t('map.noCitiesMatch')}</p>
            )}
            <ul className="mt-2 space-y-2">
              {visibleRegions.map((region) => (
                <li key={region.id}>
                  <button
                    type="button"
                    onClick={() => flyToRegion(region)}
                    className="flex w-full items-center justify-between rounded-xl border border-slate-200 px-3 py-2 text-left text-sm transition hover:border-lagoon"
                  >
                    <span className="font-medium text-ocean">{region.name}</span>
                    <AlertBadge level={region.level} />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  )
}