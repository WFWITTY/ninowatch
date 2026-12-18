import { useState, useEffect, useCallback } from 'react'

// WMO weather codes from Open-Meteo, grouped into our three simple icons
function iconFor(code) {
  if ([0, 1].includes(code)) return 'sun'
  if ([2, 3, 45, 48].includes(code)) return 'cloud'
  return 'rain' // drizzle, rain, showers, storms
}

function airLabel(pm25) {
  if (pm25 == null) return 'Unknown'
  if (pm25 <= 35) return 'Good'
  if (pm25 <= 75) return 'Moderate'
  return 'Poor'
}

export function useLiveWeather(lat, lon) {
  const [state, setState] = useState({ loading: true, error: null, data: null })

  const load = useCallback(async () => {
    setState({ loading: true, error: null, data: null })
    try {
      const weatherUrl =
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}` +
        `&current=temperature_2m,relative_humidity_2m,wind_speed_10m,precipitation` +
        `&daily=weather_code,precipitation_sum,temperature_2m_max,temperature_2m_min` +
        `&timezone=auto&forecast_days=7`

      const airUrl =
        `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat}&longitude=${lon}` +
        `&current=pm2_5&timezone=auto`

      const [weatherRes, airRes] = await Promise.all([fetch(weatherUrl), fetch(airUrl)])
      if (!weatherRes.ok) throw new Error('Weather service did not respond')

      const weather = await weatherRes.json()
      const air = airRes.ok ? await airRes.json() : null

      const outlook = weather.daily.time.slice(0, 7).map((date, i) => ({
        day: new Date(date).toLocaleDateString('en-NG', { weekday: 'short' }),
        type: iconFor(weather.daily.weather_code[i]),
        temp: `${Math.round(weather.daily.temperature_2m_max[i])}°`,
      }))

      const todayRain = weather.daily.precipitation_sum[0] ?? 0

      setState({
        loading: false,
        error: null,
        data: {
          temp: `${Math.round(weather.current.temperature_2m)}°C`,
          humidity: `${Math.round(weather.current.relative_humidity_2m)}%`,
          wind: `${Math.round(weather.current.wind_speed_10m)} km/h`,
          rainToday: todayRain,
          air: airLabel(air?.current?.pm2_5),
          outlook,
        },
      })
    } catch (err) {
      console.log('Weather fetch failed', err)
      setState({ loading: false, error: 'We could not load live weather right now.', data: null })
    }
  }, [lat, lon])

  useEffect(() => {
    load()
  }, [load])

  return { ...state, retry: load }
}