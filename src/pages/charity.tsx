import './charity.css'

function Charity() {
  return (
    <main className="charity">
      <section className="charity-topsection">
        <h1>Charities are helping</h1>
        <p>
          These charities actively prevent food waste and offer help to those
          who need it
        </p>
      </section>

      <div className="charity-cards">
        <div className="charity-card">
          <div className="charity-card-top">
            <div className="charity-logo"></div>
            <h2>Name</h2>
          </div>
          <p>text</p>
          <a className="charity-link" href="#">link</a>
        </div>

        <div className="charity-card">
          <div className="charity-card-top">
            <div className="charity-logo"></div>
            <h2>Name</h2>
          </div>
          <p>text</p>
          <a className="charity-link" href="#">link</a>
        </div>

        <div className="charity-card">
          <div className="charity-card-top">
            <div className="charity-logo"></div>
            <h2>Name</h2>
          </div>
          <p>text</p>
          <a className="charity-link" href="#">link</a>
        </div>
      </div>
    </main>
  )
}

export default Charity
