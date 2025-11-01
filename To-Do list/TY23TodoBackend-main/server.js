const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')
const connectDB = require('./config/db')

// Load env variables
dotenv.config()

const authRoutes = require('./routes/authRoutes')
const todoRoutes = require('./routes/todoRoutes')

const app = express()
const PORT = process.env.PORT || 5000

// Connect to MongoDB
connectDB()

// Middleware
app.use(express.json())
app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:5173' }))

// Routes
app.use('/api/auth', authRoutes)
app.use('/api/todos', todoRoutes)

// Health check
app.get('/api/health', (req, res) => res.json({ status: 'ok' }))

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})