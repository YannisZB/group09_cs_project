import './food_usage.css'
import { foods } from '../data/food_data'

function Foodusage() {
    const food = foods[0]

    return (
        <main className="FU">
        <section className="FU-topsection">
            <h1>Food Usage</h1>
            <p>
            Scroll through for lessons to increase the lifespan of popular food items
            </p>
            <div className="FU-scrollthrough">
                <div className="FU-card">
        </div>
        </section>

        <section className="FU-search">
        </section>

        <section className="FU-usage_tips">
        </section>
        </main>
  )
}

export default Foodusage