import { useCallback } from 'react'
import { HashRouter, Navigate, Route, Routes, useNavigate } from 'react-router-dom'
import Footer from './components/Footer'
import Header from './components/Header'
import AboutPage from './pages/AboutPage'
import ActivitiesPage from './pages/ActivitiesPage'
import ClassesPage from './pages/ClassesPage'
import ContactPage from './pages/ContactPage'
import FoodPage from './pages/FoodPage'
import HomePage from './pages/HomePage'
import NewsPage from './pages/NewsPage'
import PhotosPage from './pages/PhotosPage'
import type { Section } from './types'
import './App.scss'

function AppLayout() {
  const navigate = useNavigate()
  const go = useCallback((section: Section) => {
    navigate(`/${section}`)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [navigate])

  return (
    <div className="page">
      <Header go={go} />
      <main className="main">
        <Routes>
          <Route path="/" element={<HomePage go={go} />} />
          <Route path="/uvod" element={<HomePage go={go} />} />
          <Route path="/o-nas" element={<AboutPage />} />
          <Route path="/tridy" element={<ClassesPage go={go} />} />
          <Route path="/aktivity" element={<ActivitiesPage />} />
          <Route path="/aktuality" element={<NewsPage />} />
          <Route path="/stravovani" element={<FoodPage />} />
          <Route path="/foto" element={<PhotosPage />} />
          <Route path="/kontakt" element={<ContactPage />} />
          <Route path="*" element={<Navigate to="/uvod" replace />} />
        </Routes>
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
