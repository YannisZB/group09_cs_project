import { Link } from 'react-router-dom'
import './game_pages.css'

function Game_Information() {
    return(
    <main className="game">

        <section className="game-topsection">
            <h1>*Food Waste Game Name*</h1>
                <p>
                    *small intro to game*
                </p>
                <p>
                    *large paragraph about information in game*
                    *explination of game mechanics*
                </p>

            <div className="game-topsection-button">
                <Link to="/game" className="game-button game-information-button">
                    Back to game!
                </Link>
            </div>
        </section>

    </main>

    )
}

export default Game_Information