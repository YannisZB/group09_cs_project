import { Link } from 'react-router-dom'
import './game_page.css'

function Game_Page() {
    return(
    <main className="game">

        <section className="game-topsection">
            <h1>*Food Waste Game Name*</h1>
                <p>
                    *small intro to game*
                </p>

            <div className="game-topsection-button">
                <Link to="/food-usage" className="game-button game-information-button">
                    Learn more about the game here!
                </Link>
            </div>
        </section>

      <section className="game-gamesection">
        <p>
        *insert game here*    
        </p>   
      </section>
    
    </main>

    )
}

export default Game_Page