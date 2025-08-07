const express = require('express')
const cors = require('cors')

const app = express()
const PORT = 3001

app.use(cors())
app.use(express.json())

const users = [
  { id: 1, email: 'test@example.com', password: '123456', name: 'Keishy' }
]

app.get('/users', (req, res) => {
  const { email, password } = req.query
  const user = users.find(u => u.email === email && u.password === password)
  if (user) {
    res.json([user])
  } else {
    res.json([])
  }
})
app.get('/', (req, res) => {
  res.json({ message: 'Server is running!' })
})

app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`)
})