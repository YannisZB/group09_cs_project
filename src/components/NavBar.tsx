import { NavLink } from 'react-router-dom'
import './NavBar.css'

function NavBar() {
  return (
    <nav className="navbar">
      <span className="navbar-title">Waste Less</span>
      <ul className="navbar-links">
        <li>
          <NavLink to="/" end className="navbar-link">Home</NavLink>
        </li>
        <li>
          <NavLink to="/info" className="navbar-link">Info</NavLink>
        </li>
        <li>
          <NavLink to="/food-usage" className="navbar-link">Food Usage</NavLink>
        </li>
        <li>
          <NavLink to="/recycling" className="navbar-link">Recycling</NavLink>
        </li>
        <li>
          <NavLink to="/charities" className="navbar-link">Charities</NavLink>
        </li>
        <li>
          <NavLink to="/game" className="navbar-link">Game</NavLink>
        </li>
      </ul>
    </nav>
  )
}

export default NavBar