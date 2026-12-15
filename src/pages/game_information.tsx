import { Link } from 'react-router-dom'
import './game_pages.css'
import screenshot from "../assets/food_game_screenshot.png"

function Game_Information() {
    return(
    <main className="game">

        <section className="game-topsection">
            <h1>The Food Waste Game</h1>
            <section className='game-midsection'>
                <div    className='screenshot'>
                    <img src={screenshot} alt="screenshot of game"/>
                </div>
                <h2>
                    Explination of the game's educational features:
                </h2>
                
                
                <p>
                    The food waste game is a game designed to help you learn some basic skills about how to reduce your own food waste!
                </p>
                
                <p>
                    The game is split into three parts: The fridge stage, The kitchen stage, The bin stage. 
                </p>
                <p>
                    The fridge stage teaches you to throw out the food that is no longer useable, food that has expired and is dangerous needs to be thrown out.
                </p>
                <p>
                    This stage also teaches about the distinction between 'best before' and 'use by': in the UK 'use by' marks a strick date, after which using or eating that food item could lead to you getting ill;
                    while the 'best before' date marks when food might start losing flavour or lowering in quality instead of when it is unsafe to eat.
                </p>

            
                <p>
                    The kitchen stage teaches you how to use up the food in a way that reduces the amount of food that goes off. 
                    Teaching you that by using food that is close to it's use by date, you to reduce the amount of food that will go off.

                </p>
            
            
                <p>
                    The bin stage teaches you how to dispose of food packaging generally. It is important to consider that what can be put in the recycling bin and what colour your bins are is dependent on what area of the UK you live in. 
                    for example:

                    West Lindsey has: 
                    Black - non-recyclable,
                    Blue - mixed recycling,
                    Purple-lidded - paper, carboard, and food packaging,
                    Green - garden waste,
                    food waste caddy - food scraps

                    while neigbouring district Bassetlaw has:
                    Green - general waste (non-recyclable),
                    Blue - mixed recycling,
                    Black - glass recycling, 
                    Brown - garden waste,
                    Grey caddie - food waste, 

                    Even in two neighbouring councils what can be put in the different bin types, what bin types exist, and even what colours the bin type are changes. 
                    Always check your local councils website for information on what bins to use for what, espescially around what plastic types can be recycled near you or need to be put in non-recycling 
                </p>
                <h2>
                    Gameplay:
                </h2>
                <p>
                    The general gameplay of all three stages is based on selecting, dragging, and dropping procedurally generated the right food items in the right place.
                </p>
                <p>
                    The first stage requires you to hover over different food items and reading the descriptions, then dragging and dropping the food items that have a 'use by' date that is yesterday or older. 
                    If the food dropped on the bin is out of date it is thown away and points are given, otherwise the player is given a warning and explination that they are attempting to throw away food that is still good.
                    The stage ends when the player presses the 'done' button in the bottom right
                    Points are given to the player for every item within date that was not thrown away and the end of the stage.
                </p>
                <p>
                    The second stage takes up to 5 items from the previous stage. 
                    To clear with maximum points the player has to pick the 3 food items with the closest expiery date to the current day and put them in the pot. 
                    After putting  3 food items in the pot the done button will appear allowing the user to end the stage and progress, with a screen explaining the score they got for that stage.
                </p>
                <p>
                    The final stage requires the user to place the items of rubbish in the generally correct bin (where most councils would have them).
                    Once all six have been correctly sorted the game finishes and the player is provided a final score and a log of the wrong actions made and what was wrong with the wrong actions.
                </p>
            </section>

            <div className="game-return-button">
                <Link to="/game" className="game-button game-information-button">
                    Back to game!
                </Link>
            </div>
        </section>

    </main>

    )
}

export default Game_Information