import { Routes, Route } from 'react-router-dom'
import NavBar from './components/NavBar.tsx'
import Home from './pages/home.tsx'
import Charity from './pages/charity.tsx'

function App() {
  return (
    <div className="app">
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/charities" element={<Charity />} />
      </Routes>
    </div>
  )
}

export default App