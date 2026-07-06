const express = require('express');
const router = express.Router();
const {
  getAllTodos, getTodoById, createTodo, putTodo, patchTodo, deleteTodo, resetDaily
} = require('../controllers/todoController');
const { protect } = require('../middlewares/auth');

router.use(protect); // all routes below require login

router.get('/', getAllTodos);
router.post('/reset', resetDaily);
router.get('/:id', getTodoById);
router.post('/', createTodo);
router.put('/:id', putTodo);
router.patch('/:id', patchTodo);
router.delete('/:id', deleteTodo);

module.exports = router;