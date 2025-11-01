const Todo = require('../models/Todo')

// Get all todos for the authenticated user
exports.getTodos = async (req, res) => {
  try {
    const todos = await Todo.find({ user: req.user.id }).sort({ createdAt: -1 })
    return res.json(todos)
  } catch (err) {
    console.error(err)
    return res.status(500).json({ message: 'Server error', error: err.message })
  }
}

// Create a new todo for the authenticated user
exports.createTodo = async (req, res) => {
  try {
    const { title, description } = req.body
    if (!title) return res.status(400).json({ message: 'Title is required' })

    const todo = new Todo({ user: req.user.id, title, description: description || '' })
    await todo.save()
    return res.status(201).json(todo)
  } catch (err) {
    console.error(err)
    return res.status(500).json({ message: 'Server error', error: err.message })
  }
}

// Update a todo (only owner)
exports.updateTodo = async (req, res) => {
  try {
    const { id } = req.params
    const { title, description, completed } = req.body

    const todo = await Todo.findById(id)
    if (!todo) return res.status(404).json({ message: 'Todo not found' })
    if (String(todo.user) !== String(req.user.id)) return res.status(403).json({ message: 'Forbidden' })

    // Update allowed fields
    if (title !== undefined) todo.title = title
    if (description !== undefined) todo.description = description
    if (completed !== undefined) todo.completed = completed

    await todo.save()
    return res.json(todo)
  } catch (err) {
    console.error(err)
    return res.status(500).json({ message: 'Server error', error: err.message })
  }
}

// Delete a todo (only owner)
exports.deleteTodo = async (req, res) => {
  try {
    const { id } = req.params
    const todo = await Todo.findById(id)
    if (!todo) return res.status(404).json({ message: 'Todo not found' })
    if (String(todo.user) !== String(req.user.id)) return res.status(403).json({ message: 'Forbidden' })

    await todo.remove()
    return res.json({ message: 'Todo deleted' })
  } catch (err) {
    console.error(err)
    return res.status(500).json({ message: 'Server error', error: err.message })
  }
}
