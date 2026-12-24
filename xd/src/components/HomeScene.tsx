import { gsap } from 'gsap'
import { useCallback, useLayoutEffect, useRef, useState } from 'react'
import type { PointerEvent } from 'react'
import schoolPhoto from '../assets/ms-krimice.jpg'
import type { SectionNavigation } from '../types'

type OrientationPermission = typeof DeviceOrientationEvent & {
  requestPermission?: () => Promise<'granted' | 'denied'>
}

export default function HomeScene({ go }: { go: SectionNavigation }) {
  const cardRef = useRef<HTMLButtonElement>(null)
  const orientationBaseline = useRef<{ beta: number; gamma: number } | null>(null)
  const sensorActiveRef = useRef(false)
  const isTouchDevice = window.matchMedia('(pointer: coarse)').matches
  const [needsMotionPermission] = useState(() => (
    typeof DeviceOrientationEvent !== 'undefined'
    && typeof (DeviceOrientationEvent as OrientationPermission).requestPermission === 'function'
  ))
  const [motionEnabled, setMotionEnabled] = useState(!needsMotionPermission)
  const [sensorAttempt, setSensorAttempt] = useState(0)
  const [permissionError, setPermissionError] = useState('')

  useLayoutEffect(() => {
    const card = cardRef.current
    const scene = card?.parentElement
    if (!card || !scene || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const float = gsap.to(scene, {
      y: isTouchDevice ? -3 : -7,
      rotationZ: isTouchDevice ? 0 : 1.2,
      duration: 2.8,
      ease: 'sine.inOut',
      repeat: -1,
      yoyo: true,
    })
    const tiltX = gsap.quickTo(card, 'rotationX', { duration: 0.22, ease: 'power2.out' })
    const tiltY = gsap.quickTo(card, 'rotationY', { duration: 0.22, ease: 'power2.out' })
    let sensorTimeout: number | undefined

    const handleOrientation = (event: DeviceOrientationEvent) => {
      if (event.gamma === null || event.beta === null) return
      sensorActiveRef.current = true
      setPermissionError('')
      if (!orientationBaseline.current) {
        orientationBaseline.current = { beta: event.beta, gamma: event.gamma }
        return
      }

      const { beta, gamma } = orientationBaseline.current
      const betaDelta = event.beta - beta
      const gammaDelta = event.gamma - gamma
      const screenAngle = window.screen.orientation?.angle ?? 0
      const tiltXValue = screenAngle === 90 || screenAngle === 270 ? gammaDelta : betaDelta
      const tiltYValue = screenAngle === 90 || screenAngle === 270 ? betaDelta : gammaDelta

      tiltX(gsap.utils.clamp(-14, 14, -tiltXValue * 0.55))
      tiltY(gsap.utils.clamp(-16, 16, tiltYValue * 0.65))
    }

    const resetOrientationBaseline = () => {
      orientationBaseline.current = null
    }

    if (motionEnabled && typeof DeviceOrientationEvent !== 'undefined') {
      sensorActiveRef.current = false
      window.addEventListener('deviceorientation', handleOrientation)
      window.addEventListener('orientationchange', resetOrientationBaseline)
      sensorTimeout = window.setTimeout(() => {
        if (!sensorActiveRef.current) {
          setPermissionError('Gyroskop není dostupný. Zkontrolujte oprávnění a zabezpečené připojení.')
        }
      }, 2500)
    }

    return () => {
      float.kill()
      tiltX.tween?.kill()
      tiltY.tween?.kill()
      if (sensorTimeout) window.clearTimeout(sensorTimeout)
      window.removeEventListener('deviceorientation', handleOrientation)
      window.removeEventListener('orientationchange', resetOrientationBaseline)
    }
  }, [isTouchDevice, motionEnabled, sensorAttempt])

  const tiltCard = (event: PointerEvent<HTMLButtonElement>) => {
    const card = cardRef.current
    if (!card || event.pointerType === 'touch' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const bounds = card.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width - 0.5
    const y = (event.clientY - bounds.top) / bounds.height - 0.5
    gsap.to(card, {
      rotationX: -y * 9,
      rotationY: x * 11,
      duration: 0.35,
      ease: 'power2.out',
      overwrite: 'auto',
    })
  }

  const enableMotion = useCallback(async () => {
    if (typeof DeviceOrientationEvent === 'undefined') {
      setPermissionError('Tento prohlížeč nepodporuje pohybové senzory.')
      return
    }

    const orientationEvent = DeviceOrientationEvent as OrientationPermission
    if (!orientationEvent.requestPermission) {
      orientationBaseline.current = null
      sensorActiveRef.current = false
      setPermissionError('')
      setMotionEnabled(true)
      setSensorAttempt((attempt) => attempt + 1)
      return
    }

    try {
      const permission = await orientationEvent.requestPermission()
      if (permission === 'granted') {
        setPermissionError('')
        orientationBaseline.current = null
        sensorActiveRef.current = false
        setMotionEnabled(true)
        setSensorAttempt((attempt) => attempt + 1)
      } else {
        setPermissionError('Povolení pohybu nebylo uděleno.')
      }
    } catch {
      setPermissionError('Pohybové senzory se nepodařilo zapnout.')
    }
  }, [])

  const resetCard = (event: PointerEvent<HTMLButtonElement>) => {
    const card = cardRef.current
    if (!card || event.pointerType === 'touch' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    gsap.to(card, { rotationX: 0, rotationY: 0, duration: 0.5, ease: 'power2.out', overwrite: 'auto' })
  }

  return (
    <div className="home-hero__scene">
      <button
        ref={cardRef}
        type="button"
        className="home-scene__card"
        onPointerMove={tiltCard}
        onPointerLeave={resetCard}
        onClick={() => go('foto')}
        aria-label="Naše školka – prohlédnout fotografie mateřské školy v Křimicích"
      >
        <img src={schoolPhoto} alt="Budova Mateřské školy Plzeň–Křimice" />
        <span className="home-scene__caption">
          <span>Naše školka</span>
          <span className="home-scene__arrow" aria-hidden="true">↗</span>
        </span>
      </button>
      {isTouchDevice && needsMotionPermission && !motionEnabled && (
        <>
          <button type="button" className="home-scene__motion-button" onClick={enableMotion}>
            Zapnout gyroskop
          </button>
          {permissionError && <span className="home-scene__motion-error" role="status">{permissionError}</span>}
        </>
      )}
      {isTouchDevice && motionEnabled && permissionError && (
        <span className="home-scene__motion-error" role="status">{permissionError}</span>
      )}
    </div>
  )
}
