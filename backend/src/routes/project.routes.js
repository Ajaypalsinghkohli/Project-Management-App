import express from 'express';
import {
  createProject,
  getProjects,
  getProject,
  updateProject,
  deleteProject,
  addMember
} from '../controllers/project.controller.js';
import { protect } from '../middleware/auth.js';
import { validateProject } from '../middleware/validator.js';

const router = express.Router();

router.use(protect);

router.route('/')
  .post(validateProject, createProject)
  .get(getProjects);

router.route('/:id')
  .get(getProject)
  .patch(updateProject)
  .delete(deleteProject);

router.post('/:id/members', addMember);

export default router;
