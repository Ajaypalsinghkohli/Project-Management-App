import express from 'express';
import {
  createTask,
  getProjectTasks,
  updateTask,
  deleteTask,
  getTaskStats
} from '../controllers/task.controller.js';
import { protect } from '../middleware/auth.js';
import { validateTask } from '../middleware/validator.js';

const router = express.Router();

router.use(protect);

router.route('/')
  .post(validateTask, createTask);

router.get('/stats', getTaskStats);
router.get('/project/:projectId', getProjectTasks);

router.route('/:id')
  .patch(updateTask)
  .delete(deleteTask);

export default router;
