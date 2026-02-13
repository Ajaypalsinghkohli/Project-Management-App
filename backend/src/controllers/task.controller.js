import Task from '../models/Task.js';
import Project from '../models/Project.js';
import { successResponse, errorResponse } from '../utils/response.js';


// ✅ Create Task
export const createTask = async (req, res, next) => {
  try {
    const { project, assignedTo, ...rest } = req.body;

    const projectExists = await Project.findById(project);
    if (!projectExists) {
      return errorResponse(res, 404, 'Project not found');
    }

    const taskData = {
      ...rest,
      project,
      createdBy: req.user.id,
    };

    // ✅ Only add assignedTo if valid
    if (assignedTo && assignedTo !== '') {
      taskData.assignedTo = assignedTo;
    }

    const task = await Task.create(taskData);

    return successResponse(res, 201, 'Task created successfully', task);

  } catch (error) {
    next(error);
  }
};



// ✅ Get Tasks of a Project
export const getProjectTasks = async (req, res, next) => {
  try {
    const tasks = await Task.find({ project: req.params.projectId })
      .populate('assignedTo', 'name email')
      .populate('createdBy', 'name email');

    return successResponse(res, 200, 'Tasks fetched successfully', tasks);

  } catch (error) {
    next(error);
  }
};



// ✅ Update Task
export const updateTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return errorResponse(res, 404, 'Task not found');
    }

    // Simple field updates
    task.title = req.body.title || task.title;
    task.description = req.body.description || task.description;
    task.status = req.body.status || task.status;
    task.priority = req.body.priority || task.priority;
    task.dueDate = req.body.dueDate || task.dueDate;

    // ✅ Safe assignedTo handling
    if (req.body.assignedTo !== undefined) {
      if (req.body.assignedTo === '' || req.body.assignedTo === null) {
        task.assignedTo = null;
      } else {
        task.assignedTo = req.body.assignedTo;
      }
    }

    await task.save();

    return successResponse(res, 200, 'Task updated successfully', task);

  } catch (error) {
    next(error);
  }
};



// ✅ Delete Task
export const deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return errorResponse(res, 404, 'Task not found');
    }

    await task.deleteOne();

    return successResponse(res, 200, 'Task deleted successfully');

  } catch (error) {
    next(error);
  }
};



// ✅ Dashboard Stats
// ✅ Dashboard Stats
export const getTaskStats = async (req, res, next) => {
  try {
    // Count projects owned by user
    const projectsCount = await Project.countDocuments({
      owner: req.user.id
    });

    // Count all tasks created by user
    const totalTasks = await Task.countDocuments({
      createdBy: req.user.id
    });

    const completedTasks = await Task.countDocuments({
      createdBy: req.user.id,
      status: 'completed'
    });

    const pendingTasks = totalTasks - completedTasks;

    return successResponse(res, 200, 'Stats fetched successfully', {
      projectsCount,
      totalTasks,
      completedTasks,
      pendingTasks
    });

  } catch (error) {
    next(error);
  }
};

