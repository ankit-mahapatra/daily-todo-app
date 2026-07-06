const User = require('../models/User');
const Todo = require('../models/Todo');

// Admin: get all users
async function getAllUsers(req, res, next) {
  try {
    const users = await User.find().select('-password');
    res.status(200).json({ success: true, count: users.length, data: users });
  } catch (err) {
    next(err);
  }
}

// Admin: get all todos (from every user), with user info populated
async function getAllTodos(req, res, next) {
  try {
    const todos = await Todo.find().populate('user', 'name email role');
    res.status(200).json({ success: true, count: todos.length, data: todos });
  } catch (err) {
    next(err);
  }
}

// Admin: get todos for a specific user
async function getUserTodos(req, res, next) {
  try {
    const todos = await Todo.find({ user: req.params.userId });
    res.status(200).json({ success: true, count: todos.length, data: todos });
  } catch (err) {
    next(err);
  }
}

module.exports = { getAllUsers, getAllTodos, getUserTodos };