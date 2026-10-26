import './info.css'

function Info() {
  return (
    <main className="info">
      <h1 className="info-title">Why Food Waste Matters</h1>

      <div className="info-cards">
        <div className="info-card info-card-orange">
          <p>
            <strong className="info-stat">X%</strong> of food waste occurs in a
            uk household.
          </p>
          <p>
            <strong className="info-stat">X%</strong> of global waste is caused
            by households
          </p>
          <p>
            <strong className="info-stat">£x</strong> is the average cost of
            food that households spend on wasted food
          </p>
        </div>

        <div className="info-card info-card-blue">
          <p>
            <strong className="info-stat">X%</strong> of recycling is sorted
            wrong. 1 incorrectly sorted item can cause x issues
          </p>
        </div>
      </div>

      <section className="info-bottomtext">
        <p>
          Food waste is an environmental catastrophe and is a problem
          because....
        </p>
      </section>
    </main>
  )
}

export default Info
