import './charity.css'
import { Link } from 'react-router-dom'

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
            <div className="charity-logo">
              <img
                src="https://felix.org/dist/assets/images/icons/favicon/apple-touch-icon.png"
                alt="Felix logo"
              />
            </div>
            <h2>Felix</h2>
          </div>
          <p>
            Rescues good surplus food from shops, farms and suppliers and gets
            it to charities and community groups in every local authority area
            of the UK.
          </p>
          <p className="charity-stat">
            8,000 charities and community organisations supported
          </p>
          <a
            className="charity-link"
            href="https://felix.org/get-involved"
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit Felix
          </a>
        </div>

        <div className="charity-card">
          <div className="charity-card-top">
            <div className="charity-logo">
              <img
                src="https://erqmmfyzvm2.exactdn.com/wp-content/uploads/2026/01/07094258/cropped-Foodcycle_Master-Small-Use-Logo_Orange_rgb-1.png?strip=all&resize=192%2C192"
                alt="FoodCycle logo"
              />
            </div>
            <h2>FoodCycle</h2>
          </div>
          <p>
            Cooks free community meals from food that would otherwise have been
            thrown away. The meals are made by volunteers and are open to
            anyone.
          </p>
          <p className="charity-stat">
            349 tonnes of food saved from going to waste
          </p>
          <a
            className="charity-link"
            href="https://foodcycle.org.uk/volunteer-roles/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit FoodCycle
          </a>
        </div>

        <div className="charity-card">
          <div className="charity-card-top">
            <div className="charity-logo">
              <img
                src="https://i0.wp.com/cityharvest.org.uk/wp-content/uploads/2023/01/cropped-City-Harvest-logo.png?fit=192%2C192&ssl=1"
                alt="City Harvest logo"
              />
            </div>
            <h2>City Harvest</h2>
          </div>
          <p>
            Collects surplus food from across London and delivers it free to
            organisations feeding people who need it, instead of letting it go
            to waste.
          </p>
          <p className="charity-stat">
            Food for over 1.2 million meals every month
          </p>
          <a
            className="charity-link"
            href="https://cityharvest.org.uk/volunteer/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit City Harvest
          </a>
        </div>

        <div className="charity-card">
          <div className="charity-card-top">
            <div className="charity-logo">
              <img
                src="https://www.trussell.org.uk/icon.svg"
                alt="Trussell logo"
              />
            </div>
            <h2>Trussell</h2>
          </div>
          <p>
            Supports a UK-wide network of food banks giving emergency food and
            practical help, and campaigns to end the need for food banks
            altogether.
          </p>
          <p className="charity-stat">
            One in seven people in the UK face hunger
          </p>
          <a
            className="charity-link"
            href="https://www.trussell.org.uk/support-us"
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit Trussell
          </a>
        </div>

      </div>

      <div className="FU-previous-next-buttons">
            <Link to="/recycling" className="FU-button FU-previous">
            &larr; Previous
            </Link>
            <Link to="/game" className="FU-button FU-next">
            Next &rarr;
            </Link>
        </div>

    </main>
  )
}

export default Charity
