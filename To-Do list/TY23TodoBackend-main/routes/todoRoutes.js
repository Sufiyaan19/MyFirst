const express = require('express')
const router = express.Router()
const auth = require('../middleware/authMiddleware')
const { getTodos, createTodo, updateTodo, deleteTodo } = require('../controllers/todoController')

// All routes under /api/todos are protected
router.use(auth)

// GET /api/todos
router.get('/', getTodos)

// POST /api/todos
router.post('/', createTodo)

// PUT /api/todos/:id
router.put('/:id', updateTodo)

// DELETE /api/todos/:id
router.delete('/:id', deleteTodo)

module.exports = router
