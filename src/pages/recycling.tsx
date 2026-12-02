import { useState } from 'react'
import { Link } from 'react-router-dom'
import './recycling.css'
import apple from '../assets/apple.png'
import milk from '../assets/milk.svg'
import bread from '../assets/bread.svg'
import can from '../assets/can.png'
import jar from '../assets/jar.png'
import cardboard from '../assets/cardboard.png'

// one lesson for each kind of rubbish the game asks you to sort
const lessons = [
  {
    name: 'Food Scraps',
    picture: apple,
    what: 'Peelings, cores and stalks, eggshells, bones and whatever is left on the plate.',
    how: 'All of it goes in the FOOD WASTE bin, cooked or raw, meat and bones included.',
    why: 'Buried in landfill it rots without air and gives off methane, a much stronger greenhouse gas than carbon dioxide. Collected on its own it becomes biogas for electricity and fertiliser for farms.',
  },
  {
    name: 'Plastic Bottles and Pots',
    picture: milk,
    what: 'Milk bottles, drinks bottles and yoghurt pots. Anything stiff enough to hold its shape.',
    how: 'Empty it, give it a quick rinse and put it in the RECYCLING bin. Leave the lid on, loose lids are too small for the sorting machines and get lost.',
    why: 'Drink left in the bottom can spoil the rest of the load. Clean bottles come back as new bottles, fleece and drainage pipe.',
  },
  {
    name: 'Tins and Cans',
    picture: can,
    what: 'Drinks cans and food tins.',
    how: 'Rinse it out and put it in the RECYCLING bin. The label can stay on.',
    why: 'Metal melts down again and again without getting any worse. A can made from recycled aluminium uses about a twentieth of the energy of one made from raw ore.',
  },
  {
    name: 'Glass Bottles and Jars',
    picture: jar,
    what: 'Jars and bottles, any colour.',
    how: 'Rinse it, take the lid off and put the jar in the RECYCLING bin. The metal lid goes in loose.',
    why: 'Bottles and jars melt down endlessly into new ones. Drinking glasses and Pyrex do not melt at the same heat, so they are kept out of it.',
  },
  {
    name: 'Card and Paper',
    picture: cardboard,
    what: 'Egg boxes, cereal packets and cardboard boxes.',
    how: 'Flatten it and put it in the RECYCLING bin, as long as it is dry and clean.',
    why: 'Wet or greasy paper clogs up the pulping at the mill and gets pulled back out. Dry card is back on the shelf as a new box within weeks.',
  },
  {
    name: 'Wrappers, Bags and Trays',
    picture: bread,
    what: 'Crisp packets, cheese and ham wrappers, bread bags and polystyrene trays.',
    how: 'These go in the GENERAL WASTE bin. Soft plastic and foam are not collected with the rest of your recycling.',
    why: 'They are too thin and too light for the sorting machines, and film tangles in the moving parts. Larger supermarkets do take clean bags and wrapping back at the front of the store.',
  },
]

function Recycling() {
  const [lesson, setLesson] = useState(0)

  // go to the next lesson, back to the first one when we run out
  function nextLesson() {
    if (lesson === lessons.length - 1) {
      setLesson(0)
    } else {
      setLesson(lesson + 1)
    }
  }

  return (
    <main className="recycling">
      <h1 className="recycling-title">Recycling Methods</h1>

      <div className="recycling-infobox">
        <p className="recycling-infobox-bold">
          Incorrect recycling causes many issues environmentally and ethically.
        </p>
        <p>
          Scroll through our quick lessons for a short guide on how different
          kinds of waste should be disposed of.
        </p>
      </div>

      <p className="recycling-scrolltext">Scroll through for lessons</p>

      <div className="recycling-lesson">
        <img
          className="recycling-lesson-picture"
          src={lessons[lesson].picture}
          alt={lessons[lesson].name}
        />
        <div className="recycling-lesson-text">
          <h2>{lessons[lesson].name}</h2>
          <p>{lessons[lesson].what}</p>
          <p>{lessons[lesson].how}</p>
          <p>{lessons[lesson].why}</p>
        </div>
        <button className="recycling-arrow" onClick={nextLesson}>
          &rarr;
        </button>
      </div>

      <Link to="/game" className="recycling-gamebutton">
        Click here to play our game and test your knowledge
      </Link>

      <div className="recycling-bottombuttons">
        <Link to="/info" className="recycling-button recycling-previous">
          &larr; Previous
        </Link>
        <Link to="/recycling-test" className="recycling-button recycling-next">
          Next &rarr;
        </Link>
      </div>
    </main>
  )
}

export default Recycling
