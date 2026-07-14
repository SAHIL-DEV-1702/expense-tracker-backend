const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')

dotenv.config()

const dbConnection = require('./config/db.connection.js')
const router = require('./Routes/expese.router.js')

const app = express()

app.use(cors())
app.use(express.json())

app.get('/', (req, res) => {
    res.json({ message: 'Expense tracker API is running' })
})

app.use('/api', router)

dbConnection()

const PORT = process.env.PORT || 8000

app.listen(PORT, () => {
    console.log(`App is listening on port ${PORT}`)
})