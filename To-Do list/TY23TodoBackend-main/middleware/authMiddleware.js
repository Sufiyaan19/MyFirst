const jwt = require('jsonwebtoken')
const User = require('../models/User')

// Protect routes and attach user to req.user
module.exports = async (req, res, next) => {
  const authHeader = req.headers.authorization || ''
  const token = authHeader.startsWith('Bearer ') ? authHeader.split(' ')[1] : null
  if (!token) return res.status(401).json({ message: 'No token provided' })

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    // Optionally fetch user from DB to ensure still exists
    const user = await User.findById(decoded.id)
    if (!user) return res.status(401).json({ message: 'Invalid token (user not found)' })
    req.user = { id: user._id, email: user.email }
    next()
  } catch (err) {
    return res.status(401).json({ message: 'Token is not valid', error: err.message })
  }
}
