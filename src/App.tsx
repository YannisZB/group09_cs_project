import { Routes, Route } from 'react-router-dom'
import NavBar from './components/NavBar.tsx'
import Home from './pages/home.tsx'
import Info from './pages/info.tsx'
import Game_Page from './pages/game_page.tsx'
function App() {
  return (
    <div className="app">
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/info" element={<Info />} />
        <Route path='/game' element={<Game_Page/>} />
      </Routes>
    </div>
  )
}

export default App
