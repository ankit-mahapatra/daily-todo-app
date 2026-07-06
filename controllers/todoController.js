const Todo = require('../models/Todo');
const AppError = require('../utils/AppError');

// All todo actions are scoped to req.user._id (own todos only)

async function getAllTodos(req, res, next) {
  try {
    const filter = { user: req.user._id };
    if (req.query.category) filter.category = req.query.category;
    if (req.query.timeOfDay) filter.timeOfDay = req.query.timeOfDay;
    if (req.query.priority) filter.priority = req.query.priority;
    if (req.query.completed !== undefined) filter.completed = req.query.completed === 'true';

    const todos = await Todo.find(filter).sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: todos.length, data: todos });
  } catch (err) {
    next(err);
  }
}

async function getTodoById(req, res, next) {
  try {
    const todo = await Todo.findOne({ _id: req.params.id, user: req.user._id });
    if (!todo) return next(new AppError('Todo not found', 404));
    res.status(200).json({ success: true, data: todo });
  } catch (err) {
    next(err);
  }
}

async function createTodo(req, res, next) {
  try {
    const { title, category, timeOfDay, priority } = req.body;
    if (!title) return next(new AppError('Title is required', 400));

    const todo = await Todo.create({
      title, category, timeOfDay, priority,
      user: req.user._id
    });

    res.status(201).json({ success: true, data: todo });
  } catch (err) {
    next(err);
  }
}

async function putTodo(req, res, next) {
  try {
    const { title, category, timeOfDay, priority, completed } = req.body;
    if (!title) return next(new AppError('Title is required', 400));

    const todo = await Todo.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { title, category, timeOfDay, priority, completed },
      { new: true, runValidators: true }
    );

    if (!todo) return next(new AppError('Todo not found', 404));
    res.status(200).json({ success: true, data: todo });
  } catch (err) {
    next(err);
  }
}

async function patchTodo(req, res, next) {
  try {
    const todo = await Todo.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      req.body,
      { new: true, runValidators: true }
    );

    if (!todo) return next(new AppError('Todo not found', 404));
    res.status(200).json({ success: true, data: todo });
  } catch (err) {
    next(err);
  }
}

async function deleteTodo(req, res, next) {
  try {
    const todo = await Todo.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!todo) return next(new AppError('Todo not found', 404));
    res.status(200).json({ success: true, message: 'Deleted', data: todo });
  } catch (err) {
    next(err);
  }
}

async function resetDaily(req, res, next) {
  try {
    await Todo.updateMany({ user: req.user._id }, { completed: false });
    const todos = await Todo.find({ user: req.user._id });
    res.status(200).json({ success: true, message: 'Reset for today', data: todos });
  } catch (err) {
    next(err);
  }
}

module.exports = { getAllTodos, getTodoById, createTodo, putTodo, patchTodo, deleteTodo, resetDaily };