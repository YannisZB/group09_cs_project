import { useState } from 'react'
import { Link } from 'react-router-dom'
import './recycling.css'
import apple from '../assets/apple.png'
import recycle from '../assets/recycling.png'

// the lessons we scroll through, we can add more later
const lessons = [
  {
    name: 'Fruit and Veg',
    picture: apple,
    what: 'This is.....',
    how: 'The correct method of disposal is...',
    why: 'This is why',
  },
  {
    name: 'Plastic Packaging',
    picture: recycle,
    what: 'This is.....',
    how: 'The correct method of disposal is...',
    why: 'This is why',
  },
  {
    name: 'Tins and Cans',
    picture: recycle,
    what: 'This is.....',
    how: 'The correct method of disposal is...',
    why: 'This is why',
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
