import './info.css'
import { Link } from 'react-router-dom'

function Info() {
  return (
    <main className="info">
      <h1 className="info-title">Why Food Waste Matters</h1>

      <div className="info-cards">
        <div className="info-card info-card-orange">
          <p>
            <strong className="info-stat">~6 million tonnes</strong> of useable food was
            thrown away by UK households in 2021-2022, totalling <strong>£22.3 Billion</strong>
          </p>
          <p>
            <strong className="info-stat">£1,000</strong> is what wasted food
            costs the average family of four, every year.
          </p>
          <p>
            <strong className="info-stat">88 kg</strong> of food is wasted per
            person each year, around 1.7 kg every week.
          </p>
        </div>

        <div className="info-card info-card-blue">
          <p>
            <strong className="info-stat">210 kg</strong> is how much food the
            average UK household bins in a year.
          </p>
          <p className='extra-padding'>
            Approximately 39 million tonnes of food are purchased in the UK for home consumption, with a total of 10.2 million tonnes of household waste binned (useable and unuseable) <strong>more than a quarter of food is wasted in homes every year</strong>. 
          </p>
        </div>
        
      </div>
      <p className='small-text'>all figures from the <i>WRAP UK Food Waste & Food Surplus - KeyFacts</i><br/><a href='https://www.wrap.ngo/sites/default/files/2025-06/WRAP-UK-Food-Waste-and-Food-Surplus-Key-Facts-July-2025-v5.pdf'>click here for the full pdf if you want to learn more!</a></p>

      <section className="info-bottomtext">
        <p>
          Most food waste does not happen in shops or restaurants, it happens at home. 
          With about 60% of all food waste in the UK in 2024 coming from households.<sup>*</sup>
          <br/>

          Food that gets thrown away still requires resources and work to grow, process and deliver it. 
          When we throw away food that could have been used, all of that work is wasted. 
          Food waste is not only a waste of farmer's, and other producer's, time and effort but it also impacts the enviroment. 
          <br/>
          In 2021-2022 WRAP reported that food waste caused 18 million tons of CO2 emisions (this covers everything from gasses released in the decompostition of food in landfill, to the carbon emisions it takes to make the food that never gets eaten)<sup>*</sup>
          <br/>
          While this is bad <strong>you</strong> can help by storing food properly, understanding date labels, and using up what you already have you can do your part in reducing food waste. 
        </p>
        <p className='small-text'>
          <a href='https://commonslibrary.parliament.uk/research-briefings/cbp-7552/'><sup>*</sup>according to this 2024 goverment report</a>
          <br/>
        </p>
      </section>

      <div className="FU-previous-next-buttons">
            <Link to="/" className="FU-button FU-previous">
            &larr; Previous
            </Link>
            <Link to="/food-usage" className="FU-button FU-next">
            Next &rarr;
            </Link>
        </div>

    </main>
  )
}

export default Info
