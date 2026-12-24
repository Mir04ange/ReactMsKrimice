import { useEffect, useState } from 'react'
import Snowfall from 'react-snowfall'

export function isSnowfallSeason(date = new Date()) {
  return date.getMonth() === 11 && date.getDate() >= 23 && date.getDate() <= 31
}

export default function SeasonalSnowfall() {
  const [active, setActive] = useState(() => isSnowfallSeason())

  useEffect(() => {
    const updateSeason = () => setActive(isSnowfallSeason())
    const timer = window.setInterval(updateSeason, 60_000)

    return () => window.clearInterval(timer)
  }, [])

  if (!active || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return null
  }

  return (
    <div aria-hidden="true" role="presentation">
      <Snowfall
        color="#ffffff"
        snowflakeCount={70}
        radius={[0.8, 3]}
        speed={[0.5, 1.8]}
        wind={[-0.4, 0.8]}
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 50,
          pointerEvents: 'none',
        }}
      />
    </div>
  )
}
