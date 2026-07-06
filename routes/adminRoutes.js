const express = require('express');
const router = express.Router();
const { getAllUsers, getAllTodos, getUserTodos } = require('../controllers/adminController');
const { protect, restrictTo } = require('../middlewares/auth');

router.use(protect, restrictTo('admin')); // must be logged in AND be admin

router.get('/users', getAllUsers);
router.get('/todos', getAllTodos);
router.get('/users/:userId/todos', getUserTodos);

module.exports = router;