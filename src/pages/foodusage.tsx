import './food_usage.css'
import { foods } from '../data/food_data'
import { useState } from 'react'
import { Link } from 'react-router-dom'

function FoodUsage() {
    const [index, setIndex] = useState(0)
    const [search, setSearch] = useState('')
    const includedFoods = foods.filter((f) => f.included)
    const sortedFoods = [...foods].sort((a, b) => a.name.localeCompare(b.name))
    const food = includedFoods[index]

// remove spaces and changes any capitls to lowercase
    const searchTerm = search.trim().toLowerCase()
    const result =
    foods.find((f) => f.name.toLowerCase() === searchTerm) ??
    foods.find((f) => f.name.toLowerCase().startsWith(searchTerm)) ??
    foods.find((f) => f.name.toLowerCase().includes(searchTerm))

//goes to the next food item in the array, if it reaches the end of the array it goes back to the start
function nextFood() {
    if (index === includedFoods.length - 1) {
      setIndex(0)
    } else {
      setIndex(index + 1)
    }
  }

//goes to the previous food item in the array, if it reaches the start of the array it goes back to the end
function previousFood() {
    if (index === 0) {
      setIndex(includedFoods.length - 1)
    } else {
      setIndex(index - 1)
    }
  }

//sets the background colour of the resulting card to the colour of the food item searched, sets to white while nothing is searched.
const resultColour = searchTerm !== '' && result ? (result.colour ?? 'white') : 'white'  

return (
    <main className="FU">
        <section className="FU-topsection">
            <h1>Food Usage</h1>
            <p>
                Scroll through for lessons to increase the lifespan of popular food items
            </p>

            <div className="FU-scrollthrough">
                <div className="FU-card" style={{ background: food.colour }}>
                    <img className="FU-image" src={food.image} alt="" />

                <div className="FU-card-text">
                    <h2>{food.name}</h2>
                    <ul>
                        {food.storage_tips.map((tip) => (
                        <li key={tip}>{tip}</li>
                        ))}
                    </ul>
                </div>

                <div className="FU-controls">
                    <button onClick={previousFood}>
                    &larr;
                    </button>
                <span>
                    Food {index + 1} of {includedFoods.length}
                </span>
                    <button onClick={nextFood}>
                        &rarr;
                    </button>
                </div>  
                </div>
            </div>
        </section>
      
        <section className="FU-search">
            <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search food item"
            />

            <select 
                value={searchTerm}
                onChange={(e) => setSearch(e.target.value)}
            >
                <option value="">or select from this list</option>
                {sortedFoods.map((f) => (
                    <option key={f.name} value={f.name}>{f.name} </option>
                ))}
            </select>
        </section>

        <section className="FU-usage_tips">
            <div className="FU-card FU-result-card" style ={{ background: resultColour }}>
                {searchTerm === '' ? (
                    <p>Please type the name of a food item to search.</p>
                ) : result ? (
                <>
                    {result.image && <img className="FU-image" src={result.image} alt="" />}
                    <div className="FU-card-text">
                        <h2>{result.name}</h2>
                        <ul>
                            {result.use_up_ideas.map((idea) => (
                                <li key={idea}>{idea}</li>
                            ))}
                        </ul>
                    </div>
                </>
                ) : (
                    <p>Sorry!!! This food item is not in our database, please try again and search for a different item. 
                        <br />
                        <br />
                        Or select the drop down list to view all included items</p>
                )}
            </div>
        </section>
        <div className="FU-previous-next-buttons">
            <Link to="/info" className="FU-button FU-previous">
            &larr; Previous
            </Link>
            <Link to="/recycling" className="FU-button FU-next">
            Next &rarr;
            </Link>
        </div>
    </main>
  )
}

export default FoodUsage