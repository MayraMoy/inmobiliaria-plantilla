import { Route, Routes } from 'react-router'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import BuyPage from './pages/BuyPage'
import ContactPage from './pages/ContactPage'
import HomePage from './pages/HomePage'
import PropertyDetailPage from './pages/PropertyDetailPage'
import RentPage from './pages/RentPage'
import ServicesPage from './pages/ServicesPage'

function App() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-charcoal">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/comprar" element={<BuyPage />} />
          <Route path="/alquilar" element={<RentPage />} />
          <Route path="/propiedad/:id" element={<PropertyDetailPage />} />
          <Route path="/servicios" element={<ServicesPage />} />
          <Route path="/contacto" element={<ContactPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
