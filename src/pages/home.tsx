import { Link } from 'react-router-dom'
import './Home.css'

function Home() {
  return (
    <main className="home">
      <section className="home-half">
        <h1>Food Waste</h1>
        <p>
          Learn valuable, environmentally friendly, money saving habits for
          storing, using and disposing of food through short interactive
          lessons and quizzes.
        </p>
        <div className="home-tophalf-buttons">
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
    </main>
)
}

export default Home