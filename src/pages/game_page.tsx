import { Link } from 'react-router-dom'
import { Unity, useUnityContext } from 'react-unity-webgl'
import './game_pages.css'

function Game_Page() {
    // Points at the Unity build files in public/unity/
    // If you named your build folder something other than FoodWasteGame, change the names here to match.
    const { unityProvider, isLoaded, loadingProgression } = useUnityContext({
        loaderUrl: '/unity/FoodWasteGame.loader.js',
        dataUrl: '/unity/FoodWasteGame.data.gz',
        frameworkUrl: '/unity/FoodWasteGame.framework.js.gz',
        codeUrl: '/unity/FoodWasteGame.wasm.gz',
    })

    return(
    <main className="game">

        <section className="game-topsection">
            <h1> The Food Waste Game</h1>
                <p>
                    The food waste game is a game built to teach you about how to handle food in a less wasteful and safe way.
                </p>
                <p>
                    The higher the score the better you've done!
                </p>

            
        </section>

        <section className='game-midsection'>
            <div className="game-gamebox">
                <section className="game-gamesection">
                    {!isLoaded && (
                        <p>Loading game... {Math.round(loadingProgression * 100)}%</p>
                    )}

                    <Unity unityProvider={unityProvider}
                        style={{
                            width: '100%',
                            maxWidth: 960,
                            aspectRatio: '16 / 9',
                            visibility: isLoaded ? 'visible' : 'hidden',
                        }}
                    />
                </section> 
            </div>
        </section>

        <section className='game-bottomsection'>
            <Link to='/game_information'>
                    click here to read more about the game!
            </Link>
        </section>

        <div className="FU-previous-next-buttons">
            <Link to="/charities" className="FU-button FU-previous">
            &larr; Previous
            </Link>
            <Link to="/" className="FU-button FU-next">
            Next &rarr;
            </Link>
        </div>

    </main>

    )
}

export default Game_Page
