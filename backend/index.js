const express = require('express')
const cors = require('cors')

const PORT = 8000
const app = express()

app.use(express.json())
app.use(cors())

let pollResults = {
    yes: 0,
    no: 0
}

app.get('/results', (req, res) => {
    console.log(pollResults)
    res.json(pollResults)
})

app.post('/vote/:option', (req, res) => {
    const { option } = req.params
    
    if (option === 'yes') {
      pollResults.yes++
    } else if (option === 'no') {
      pollResults.no++
    } else {
      console.log('Route not recognized')
    }
    
    res.json({ success: true, ...pollResults })
})

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`)
})