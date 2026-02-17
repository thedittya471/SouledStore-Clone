import './App.css'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import MenSection from './pages/MenSection'
import WomenSection from './pages/WomenSection'
import SneakersSection from './pages/SneakersSection'
import LandingPage from './pages/LandingPage'

function App() {

  return (
    <div className="App">
      <Navbar />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/men" element={<MenSection />} />
        <Route path="/women" element={<WomenSection />} />
        <Route path="/sneakers" element={<SneakersSection />} />
      </Routes>
    </div>
  )
}

export default App
