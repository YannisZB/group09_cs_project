import { Routes, Route } from 'react-router-dom'
import NavBar from './components/NavBar.tsx'
import Home from './pages/home.tsx'
import Charity from './pages/charity.tsx'
import Info from './pages/info.tsx'
import Game_Page from './pages/game_page.tsx'
import Game_Information from './pages/game_information.tsx'
import Recycling from './pages/recycling.tsx'
import RecyclingTest from './pages/recyclingtest.tsx'
import FoodUsage from './pages/foodusage.tsx'
function App() {
  return (
    <div className="app">
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/charities" element={<Charity />} />
        <Route path="/info" element={<Info />} />
        <Route path="/food-usage" element={<FoodUsage />} />
        <Route path="/recycling" element={<Recycling />} />
        <Route path="/recycling-test" element={<RecyclingTest />} />
        <Route path='/game' element={<Game_Page/>} />
        <Route path = '/game_information' element = {<Game_Information/>} />
      </Routes>
    </div>
  )
}

export default App
