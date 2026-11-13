import { Link } from 'react-router-dom'
import { Unity, useUnityContext } from 'react-unity-webgl'
import './game_pages.css'

function Game_Page() {
    // Points at the Unity build files in public/unity/
    // If you named your build folder something other than FoodWasteGame, change the names here to match.
    const { unityProvider, isLoaded, loadingProgression } = useUnityContext({
        loaderUrl: '/unity/FoodWasteGame.loader.js',
        dataUrl: '/unity/FoodWasteGame.data',
        frameworkUrl: '/unity/FoodWasteGame.framework.js',
        codeUrl: '/unity/FoodWasteGame.wasm',
    })

    return(
    <main className="game">
      <section className="game-gamesection">
        <Unity
            unityProvider={unityProvider}
            style={{
                width: '100%',
                aspectRatio: '16 / 9',
                visibility: isLoaded ? 'visible' : 'hidden',
            }}
        />
      </section>

    </main>

    )
}

export default Game_Page
