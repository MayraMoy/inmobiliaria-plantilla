import { Route, Routes } from 'react-router'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import BuyPage from './pages/BuyPage'
import HomePage from './pages/HomePage'
import PropertyDetailPage from './pages/PropertyDetailPage'

function PagePlaceholder({ title }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-semibold text-obsidian">{title}</h1>
    </section>
  )
}

function App() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-charcoal">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/comprar" element={<BuyPage />} />
          <Route path="/propiedad/:id" element={<PropertyDetailPage />} />
          <Route path="/alquilar" element={<PagePlaceholder title="Alquilar" />} />
          <Route
            path="/servicios"
            element={<PagePlaceholder title="Servicios" />}
          />
          <Route path="/contacto" element={<PagePlaceholder title="Contacto" />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
