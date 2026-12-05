const express = require('express');
const taskController = require('../controllers/taskController');
const { validateTaskBody } = require('../middleware/validateTask');

const router = express.Router();

router.get('/', taskController.getTasks);
router.get('/:id', taskController.getTaskById);
router.post('/', validateTaskBody(), taskController.createTask);
router.put('/:id', validateTaskBody(), taskController.updateTask);
router.delete('/:id', taskController.deleteTask);

module.exports = router;
