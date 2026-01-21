const express = require('express');
const auth = require('../middlewares/auth');
const router = express.Router();
const tasksController = require('../controllers/tasksController');

router.get('/',tasksController.getTasks);

router.get('/:id',auth, tasksController.getOneTasks);

router.post('/',auth, tasksController.postTasks);

router.put('/:id',auth, tasksController.putTasks);

router.delete('/:id', auth,tasksController.deleteTasks);

module.exports = router;
