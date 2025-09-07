import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  // GET DATA
  const fetchTally = async () => {
    const response = await fetch('http://localhost:8000/results')
    const result = await response.json()
    setCount(result)
  }

  // POST YES
  const voteYes = async () => {
    const response = await fetch('http://localhost:8000/vote/yes', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({ yes: count})
    })
    const result = await response.json()

    if (result.success) {
      console.log(`YES sent: ${result.yes}`)
      fetchTally()
    }
  }

  // POST NO
  const voteNo = async () => {
    const response = await fetch('http://localhost:8000/vote/no', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({ no: count })
    })
    const result = await response.json()

    if (result.success) {
      console.log(`NO sent: ${result.no}`)
      fetchTally()
    }
  }

  return (
    <>
      <div>
        <h1>Poll:</h1>
        <button onClick={voteYes}
                style={{ marginRight: '10px'}}>yes.</button>
        <button  onClick={voteNo}>no.</button>
        <h2>Current Tally:</h2>
        <span>yes: {count.yes} no: {count.no}</span>
      </div>
    </>
  )
}

export default App
