import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { lazy, Suspense, useCallback, useLayoutEffect, useRef } from 'react'
import { HashRouter, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import Footer from './components/Footer'
import Header from './components/Header'
import HomePage from './pages/HomePage'
import type { Section } from './types'
import './App.scss'

const AboutPage = lazy(() => import('./pages/AboutPage'))
const ActivitiesPage = lazy(() => import('./pages/ActivitiesPage'))
const ClassesPage = lazy(() => import('./pages/ClassesPage'))
const ContactPage = lazy(() => import('./pages/ContactPage'))
const FoodPage = lazy(() => import('./pages/FoodPage'))
const NewsPage = lazy(() => import('./pages/NewsPage'))
const PhotosPage = lazy(() => import('./pages/PhotosPage'))
const SeasonalSnowfall = lazy(() => import('./components/SeasonalSnowfall'))

gsap.registerPlugin(ScrollTrigger)

function AppLayout() {
  const navigate = useNavigate()
  const location = useLocation()
  const mainRef = useRef<HTMLElement>(null)

  const go = useCallback((section: Section) => {
    navigate(`/${section}`)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [navigate])

  useLayoutEffect(() => {
    if (!mainRef.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const context = gsap.context(() => {
      gsap.fromTo(
        mainRef.current,
        { autoAlpha: 0, y: 12 },
        { autoAlpha: 1, y: 0, duration: 0.45, ease: 'power2.out', clearProps: 'opacity,transform,visibility' },
      )

      gsap.fromTo(
        '.home-hero__copy > *',
        { autoAlpha: 0, y: 22 },
        { autoAlpha: 1, y: 0, duration: 0.65, stagger: 0.12, ease: 'power3.out', delay: 0.15 },
      )

      gsap.utils.toArray<HTMLElement>('.columns, .about, .quick').forEach((section) => {
        gsap.fromTo(
          section,
          { autoAlpha: 0, y: 36 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.7,
            ease: 'power2.out',
            scrollTrigger: { trigger: section, start: 'top 88%', once: true },
          },
        )
      })
    }, mainRef)

    return () => context.revert()
  }, [location.pathname])

  return (
    <div className="page">
      <Suspense fallback={null}>
        <SeasonalSnowfall />
      </Suspense>
      <Header go={go} />
      <main className="main" ref={mainRef}>
        <Suspense fallback={<div className="route-fallback" aria-hidden="true" />}>
          <Routes>
            <Route path="/" element={<HomePage go={go} />} />
            <Route path="/uvod" element={<HomePage go={go} />} />
            <Route path="/o-nas" element={<AboutPage />} />
            <Route path="/tridy" element={<ClassesPage go={go} />} />
            <Route path="/aktivity" element={<ActivitiesPage />} />
            <Route path="/aktuality" element={<NewsPage />} />
            <Route path="/stravovani" element={<FoodPage go={go} />} />
            <Route path="/foto" element={<PhotosPage />} />
            <Route path="/kontakt" element={<ContactPage />} />
            <Route path="*" element={<Navigate to="/uvod" replace />} />
          </Routes>
        </Suspense>
      </main>
      <Footer go={go} />
    </div>
  )
}

export default function App() {
  return (
    <HashRouter>
      <AppLayout />
    </HashRouter>
  )
}
