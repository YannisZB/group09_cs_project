import { Link } from 'react-router-dom'
import './game_pages.css'

function Game_Page() {
    return(
    <main className="game">

        <section className="game-topsection">
            <h1>*Food Waste Game Name*</h1>
                <p>
                    *small intro to game*
                </p>

            
        </section>

        <section className='game-midsection'>
            <div className="game-gamebox">
                <p>
                    *insert game here*    
                </p>   
            </div>
        </section>

        <section className='game-bottomsection'>
            <p className='game-bottomsection-link'>
                <Link to="/game_information" className="game game-link">
                    Learn more about the game here!
                </Link>
            </p>
        </section>

    </main>

    )
}

export default Game_Page