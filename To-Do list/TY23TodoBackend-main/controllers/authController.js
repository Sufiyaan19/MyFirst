const jwt = require('jsonwebtoken')
const User = require('../models/User')

// Helper to sign a JWT for a user
const signToken = (user) => {
  return jwt.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET, { expiresIn: '7d' })
}

// Register a new user
exports.registerUser = async (req, res) => {
  try {
    const { email, password } = req.body
    if (!email || !password) return res.status(400).json({ message: 'Email and password required' })

    const existing = await User.findOne({ email })
    if (existing) return res.status(400).json({ message: 'Email already registered' })

    const user = new User({ email, password })
    await user.save()

    const token = signToken(user)
    return res.status(201).json({ token, user: user.toJSON() })
  } catch (err) {
    console.error(err)
    return res.status(500).json({ message: 'Server error', error: err.message })
  }
}

// Login user and return token
exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body
    if (!email || !password) return res.status(400).json({ message: 'Email and password required' })

    const user = await User.findOne({ email })
    if (!user) return res.status(400).json({ message: 'Invalid credentials' })

    const isMatch = await user.comparePassword(password)
    if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' })

    const token = signToken(user)
    return res.json({ token, user: user.toJSON() })
  } catch (err) {
    console.error(err)
    return res.status(500).json({ message: 'Server error', error: err.message })
  }
}
