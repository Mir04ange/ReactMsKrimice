import { gsap } from 'gsap'
import { useLayoutEffect, useRef } from 'react'
import type { MouseEvent, PointerEvent } from 'react'
import schoolPhoto from '../assets/ms-krimice.jpg'
import type { SectionNavigation } from '../types'

export default function HomeScene({ go }: { go: SectionNavigation }) {
  const cardRef = useRef<HTMLButtonElement>(null)
  const cardTiltRef = useRef<gsap.core.Tween | null>(null)
  const touchStartRef = useRef<{ x: number; y: number } | null>(null)
  const draggedRef = useRef(false)
  const isTouchDevice = window.matchMedia('(pointer: coarse)').matches

  useLayoutEffect(() => {
    const card = cardRef.current
    const scene = card?.parentElement
    if (!card || !scene || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const sceneFloat = gsap.to(scene, {
      y: isTouchDevice ? -3 : -7,
      rotationZ: isTouchDevice ? 0 : 1.2,
      duration: 2.8,
      ease: 'sine.inOut',
      repeat: -1,
      yoyo: true,
    })
    const startCardTilt = () => {
      cardTiltRef.current?.kill()
      cardTiltRef.current = gsap.to(card, {
        rotationX: 1.5,
        rotationY: 2.5,
        duration: 2.8,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      })
    }
    startCardTilt()

    return () => {
      sceneFloat.kill()
      cardTiltRef.current?.kill()
      cardTiltRef.current = null
    }
  }, [isTouchDevice])

  const tiltCard = (event: PointerEvent<HTMLButtonElement>) => {
    const card = cardRef.current
    if (!card || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    if (event.pointerType === 'touch') {
      const touchStart = touchStartRef.current
      if (!touchStart) return
      const deltaX = event.clientX - touchStart.x
      const deltaY = event.clientY - touchStart.y
      if (Math.hypot(deltaX, deltaY) < 7) return
      draggedRef.current = true
    }

    cardTiltRef.current?.kill()
    cardTiltRef.current = null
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

  const resetCard = (_event: PointerEvent<HTMLButtonElement>) => {
    const card = cardRef.current
    if (!card || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    cardTiltRef.current?.kill()
    cardTiltRef.current = gsap.to(card, {
      rotationX: 0,
      rotationY: 0,
      duration: 0.45,
      ease: 'power2.out',
      overwrite: 'auto',
      onComplete: () => {
        cardTiltRef.current = gsap.to(card, {
          rotationX: 1.5,
          rotationY: 2.5,
          duration: 2.8,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
        })
      },
    })
  }

  const handlePointerLeave = (event: PointerEvent<HTMLButtonElement>) => {
    if (event.pointerType !== 'touch') resetCard(event)
  }

  const startTouchTilt = (event: PointerEvent<HTMLButtonElement>) => {
    if (event.pointerType !== 'touch') return
    event.currentTarget.setPointerCapture(event.pointerId)
    touchStartRef.current = { x: event.clientX, y: event.clientY }
    draggedRef.current = false
    cardTiltRef.current?.kill()
    cardTiltRef.current = null
  }

  const endTouchTilt = (event: PointerEvent<HTMLButtonElement>) => {
    if (event.pointerType !== 'touch' || !touchStartRef.current) return
    touchStartRef.current = null
    resetCard(event)
  }

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (draggedRef.current) {
      event.preventDefault()
      draggedRef.current = false
      return
    }
    go('foto')
  }
  return (
    <div className="home-hero__scene">
      <button
        ref={cardRef}
        type="button"
        className="home-scene__card"
        onPointerDown={startTouchTilt}
        onPointerMove={tiltCard}
        onPointerLeave={handlePointerLeave}
        onPointerUp={endTouchTilt}
        onPointerCancel={endTouchTilt}
        onClick={handleClick}
        aria-label="Naše školka – prohlédnout fotografie mateřské školy v Křimicích"
      >
        <img src={schoolPhoto} alt="Budova Mateřské školy Plzeň–Křimice" width={640} height={428} decoding="async" fetchPriority="high" />
        <span className="home-scene__caption">
          <span>Naše školka</span>
          <span className="home-scene__arrow" aria-hidden="true">↗</span>
        </span>
      </button>
    </div>
  )
}
