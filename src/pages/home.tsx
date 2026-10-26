import { Link } from 'react-router-dom'
import './Home.css'
import logo from '../assets/logo.png'
import apple from '../assets/apple.png'
import recycle from '../assets/recycling.png'
import controller from '../assets/game-controller.png'
import card1IMG from '../assets/card1.png'
import card2IMG from '../assets/card2.png'
import card3IMG from '../assets/card3.png'

function Home() {
  return (
    <main className="home">
      <section className="home-topsection">
        <h1>Food Waste</h1>
        <p>
          Learn valuable, environmentally friendly, money saving habits for
          storing, using and disposing of food through short interactive
          lessons and quizzes.
        </p>
        <div className="home-topsection-buttons">
          <Link to="/food-usage" className="home-button learning-activities-button">
            Learning Activities
          </Link>
          <Link to="/game" className="home-button play-game-button">
            Play Game
          </Link>
      </div>
      </section>

      <section className="home-midtext">
        <p>
          <strong>The issue:</strong> Large quantities of purchased food in the
          UK end up going to waste by being thrown away after not being
          consumed within its expiration date. It is also often incorrectly
          disposed of, leading to many environmental and ethical issues.
        </p>
      </section>

      <section>
        <h2 className="home-wyl">What you'll learn</h2>
        <div className="home-cards">
          <div className="home-card home-card-orange">
            <h3>Storage Tips</h3>
            <p>Tips to use up common food items before they go bad</p>
          </div>
          <div className="home-card home-card-blue">
            <h3>Recycling do's and don'ts</h3>
            <p>Correct methods for disposing of different items</p>
          </div>
          <div className="home-card home-card-green">
            <h3>Using Leftovers</h3>
            <p>Tips and tricks for using up leftovers</p>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Home