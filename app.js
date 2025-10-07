// app.js
const express = require('express')
const app = express()

app.get('/', (req, res) => {
  res.send('Hello World! 👋 This is my first GitHub project.')
})

app.get('/about', (req, res) => {
  res.send('This is a simple Express app for GitHub practice.')
})
let ad = 'i like to push it in order branch'
let abc= 'just or a fun'
const PORT = 3000
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`))
