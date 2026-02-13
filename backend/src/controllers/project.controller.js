import Project from '../models/Project.js';
import Task from '../models/Task.js';
import { successResponse, errorResponse } from '../utils/response.js';

// Create Project
export const createProject = async (req, res, next) => {
  try {
    const { name, description } = req.body;

    const project = await Project.create({
      name,
      description,
      owner: req.user.id,
      members: [{ user: req.user.id, role: 'admin' }]
    });

    return successResponse(res, 201, 'Project created successfully', project);

  } catch (error) {
    next(error);
  }
};


// Get All Projects
export const getProjects = async (req, res, next) => {
  try {
    const projects = await Project.find({
      $or: [
        { owner: req.user.id },
        { 'members.user': req.user.id }
      ]
    });

    return successResponse(res, 200, 'Projects fetched successfully', projects);

  } catch (error) {
    next(error);
  }
};


// Get Single Project
export const getProject = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id);

    if (!project) {
      return errorResponse(res, 404, 'Project not found');
    }

    const isOwner = project.owner.toString() === req.user.id;
    const isMember = project.members.some(
      m => m.user.toString() === req.user.id
    );

    if (!isOwner && !isMember && req.user.role !== 'admin') {
      return errorResponse(res, 403, 'Not authorized');
    }

    return successResponse(res, 200, 'Project fetched successfully', project);

  } catch (error) {
    next(error);
  }
};


// Update Project
export const updateProject = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id);

    if (!project) {
      return errorResponse(res, 404, 'Project not found');
    }

    if (project.owner.toString() !== req.user.id && req.user.role !== 'admin') {
      return errorResponse(res, 403, 'Not authorized');
    }

    project.name = req.body.name || project.name;
    project.description = req.body.description || project.description;
    project.status = req.body.status || project.status;

    await project.save();

    return successResponse(res, 200, 'Project updated successfully', project);

  } catch (error) {
    next(error);
  }
};


// Delete Project
export const deleteProject = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id);

    if (!project) {
      return errorResponse(res, 404, 'Project not found');
    }

    // Only owner or admin can delete
    if (
      project.owner.toString() !== req.user.id &&
      req.user.role !== 'admin'
    ) {
      return errorResponse(res, 403, 'Not authorized');
    }

    // 🔥 This will now also delete all related tasks automatically
    await project.deleteOne();

    return successResponse(
      res,
      200,
      'Project and all related tasks deleted successfully'
    );

  } catch (error) {
    next(error);
  }
};



// Add Member
export const addMember = async (req, res, next) => {
  try {
    const { userId, role } = req.body;

    const project = await Project.findById(req.params.id);

    if (!project) {
      return errorResponse(res, 404, 'Project not found');
    }

    if (project.owner.toString() !== req.user.id && req.user.role !== 'admin') {
      return errorResponse(res, 403, 'Not authorized');
    }

    const alreadyMember = project.members.find(
      m => m.user.toString() === userId
    );

    if (alreadyMember) {
      return errorResponse(res, 400, 'User already a member');
    }

    project.members.push({
      user: userId,
      role: role || 'member'
    });

    await project.save();

    return successResponse(res, 200, 'Member added successfully', project);

  } catch (error) {
    next(error);
  }
};
