import { useState } from 'react'
import type { DragEvent } from 'react'
import { Link } from 'react-router-dom'
import './recyclingtest.css'
import recycle from '../assets/recycling.png'

function RecyclingTest() {
  const [bin, setBin] = useState('')
  const [answer, setAnswer] = useState('')

  function startDrag(event: DragEvent<HTMLDivElement>) {
    event.dataTransfer.setData('text/plain', 'plastic packaging')
  }

  function allowDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault()
  }

  function dropItem(binName: string) {
    setBin(binName)
    setAnswer('')
  }

  function checkAnswers() {
    if (bin === '') {
      setAnswer('Drag the item into one of the bins first')
    } else if (bin === 'Recycling bin') {
      setAnswer('Correct, plastic packaging goes in the recycling bin')
    } else {
      setAnswer('Not quite, have another go')
    }
  }

  return (
    <main className="recyclingtest">
      <h1 className="recyclingtest-title">Recycling Methods</h1>
      <h2 className="recyclingtest-subtitle">Knowledge check</h2>

      <p className="recyclingtest-instructions">
        Drag each item to the correct disposal method
      </p>

      {/* the item waits here until it gets dragged into a bin */}
      <div className="recyclingtest-holder">
        {bin === '' && (
          <div
            className="recyclingtest-item"
            draggable
            onDragStart={startDrag}
          >
            Plastic packaging
          </div>
        )}
      </div>

      <div className="recyclingtest-bins">
        <div
          className="recyclingtest-bin"
          onDragOver={allowDrop}
          onDrop={() => dropItem('General waste')}
        >
          <p className="recyclingtest-bin-name">General waste</p>
          {/* grey box until we have a picture of a normal bin */}
          <div className="recyclingtest-bin-picture recyclingtest-bin-empty"></div>
          {bin === 'General waste' && (
            <div
              className="recyclingtest-item"
              draggable
              onDragStart={startDrag}
            >
              Plastic packaging
            </div>
          )}
        </div>

        <div
          className="recyclingtest-bin"
          onDragOver={allowDrop}
          onDrop={() => dropItem('Recycling bin')}
        >
          <p className="recyclingtest-bin-name">Recycling bin</p>
          <img
            className="recyclingtest-bin-picture"
            src={recycle}
            alt="Recycling bin"
          />
          {bin === 'Recycling bin' && (
            <div
              className="recyclingtest-item"
              draggable
              onDragStart={startDrag}
            >
              Plastic packaging
            </div>
          )}
        </div>
      </div>

      <button className="recyclingtest-checkbutton" onClick={checkAnswers}>
        Check Answers
      </button>

      <p className="recyclingtest-answer">{answer}</p>

      <div className="recyclingtest-bottombuttons">
        <Link to="/recycling" className="recyclingtest-previous">
          &larr; Previous
        </Link>
      </div>
    </main>
  )
}

export default RecyclingTest
