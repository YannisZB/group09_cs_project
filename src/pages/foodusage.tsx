import './food_usage.css'
import { foods } from '../data/food_data'
import { useState } from 'react'

function FoodUsage() {
    const [index, setIndex] = useState(0)
    const [search, setSearch] = useState('')
    const food = foods[index]

    const searchTerm = search.trim().toLowerCase()
    const result = foods.find((f) => f.name.toLowerCase().includes(searchTerm))

function nextFood() {
    if (index === foods.length - 1) {
      setIndex(0)
    } else {
      setIndex(index + 1)
    }
  }

function previousFood() {
    if (index === 0) {
      setIndex(foods.length - 1)
    } else {
      setIndex(index - 1)
    }
  }

return (
    <main className="FU">
        <section className="FU-topsection">
            <h1>Food Usage</h1>
            <p>
                Scroll through for lessons to increase the lifespan of popular food items
            </p>

            <div className="FU-scrollthrough">
                <div className="FU-card">
                    {food.image ? (
                    <img className="FU-image" src={food.image} alt="" />
                    ) : (
                    <div className="FU-image FU-placeholder" aria-hidden="true">
                        {food.name[0]}
                </div>
                )}
                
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
                    Food {index + 1} of {foods.length}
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
        </section>

        <section className="FU-usage_tips">
            <div className="FU-card FU-result-card">
                {searchTerm === '' ? (
                    <p>Please enter a search term.</p>
                ) : result ? (
                <>
                    <img className="FU-image" src={result.image} alt="" />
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
                    <p>No results found.</p>
                )}
            </div>
        </section>
    </main>
  )
}

export default FoodUsage