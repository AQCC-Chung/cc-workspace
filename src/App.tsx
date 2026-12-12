import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home/Home'
import FitTracker from './pages/FitTracker/FitTracker'
import StockMonitor from './pages/StockMonitor/StockMonitor'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/gym" element={<FitTracker />} />
          <Route path="/stock" element={<StockMonitor />} />
        </Routes>
      </main>
    </>
  )
}

export default App
