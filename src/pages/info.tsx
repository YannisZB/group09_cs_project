import './info.css'

function Info() {
  return (
    <main className="info">
      <h1 className="info-title">Why Food Waste Matters</h1>

      <div className="info-cards">
        <div className="info-card info-card-orange">
          <p>
            <strong className="info-stat">6 million tonnes</strong> of food was
            thrown away by UK households in one year.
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
          <p>
            But it is getting better. Between 2021 and 2022 the household
            food waste collected by councils fell by
            <strong className="info-stat"> 9% </strong>
            per person.
          </p>
          <p>Small changes at home really do add up.</p>
        </div>
      </div>

      <section className="info-bottomtext">
        <p>
          Most food waste does not happen in shops or restaurants, it happens
          at home. Food that gets thrown away still used land, water, fuel and
          someone's work to grow, package and deliver it, and all of that is
          wasted too. When food rots in a bin it also gives off gases that warm
          the planet. The good news is that household food waste is already
          falling, and the habits that cause it are easy ones to change: storing
          food properly, understanding date labels, and using up what you
          already have.
        </p>
      </section>

    </main>
  )
}

export default Info
