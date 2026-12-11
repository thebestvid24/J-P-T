import { useState } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { SmoothScroll } from './components/SmoothScroll'
import { MagneticCursor } from './components/MagneticCursor'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { BackToTop } from './components/BackToTop'
import { RouteTransition } from './components/RouteTransition'
import { HomePage } from './pages/HomePage'
import { DisciplinesPage } from './pages/DisciplinesPage'
import { WaterproofingPage } from './pages/WaterproofingPage'
import { RealisationsPage } from './pages/RealisationsPage'
import { IllawarraPage } from './pages/IllawarraPage'
import { QuotePage } from './pages/QuotePage'

export function App() {
  const [quoteReference, setQuoteReference] = useState<string | null>(null)

  const handleQuoteProject = (projectTitle: string) => {
    setQuoteReference(projectTitle)
    document.querySelector('#quote')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <BrowserRouter>
      <SmoothScroll>
        <MagneticCursor />
        <Navbar />
        <main>
          <RouteTransition>
            <Routes>
              <Route
                path="/"
                element={
                  <HomePage
                    quoteReference={quoteReference}
                    onQuoteProject={handleQuoteProject}
                  />
                }
              />
              <Route path="/disciplines" element={<DisciplinesPage />} />
              <Route path="/waterproofing" element={<WaterproofingPage />} />
              <Route
                path="/realisations"
                element={<RealisationsPage onSelectQuoteProject={setQuoteReference} />}
              />
              <Route path="/illawarra" element={<IllawarraPage />} />
              <Route path="/quote" element={<QuotePage preselectedNote={quoteReference} />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </RouteTransition>
        </main>
        <Footer />
        <BackToTop />
      </SmoothScroll>
    </BrowserRouter>
  )
}

export default App
