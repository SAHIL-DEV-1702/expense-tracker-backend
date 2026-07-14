const mongoose = require('mongoose')

const dbConnection = async () => {
    try {
        const mongoUri = process.env.Atlas_Url || process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/expense-tracker'
        await mongoose.connect(mongoUri)
        console.log('Database connected successfully')
    } catch (error) {
        console.log('Database connection failed. Continuing with in-memory storage for demo purposes.')
    }
}

module.exports = dbConnection