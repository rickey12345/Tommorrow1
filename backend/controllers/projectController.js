import { projectService } from '../services/projectService.js';

export const getProjects = async (req, res, next) => {
  try {
    const projects = await projectService.getAllProjects(req.user._id);
    res.json({ success: true, data: projects });
  } catch (error) { next(error); }
};

export const getProject = async (req, res, next) => {
  try {
    const { id } = req.params;
    const project = await projectService.getProject(id, req.user._id);
    if (!project) return res.status(404).json({ success: false, message: 'Project not found' });
    res.json({ success: true, data: project });
  } catch (error) { next(error); }
};

export const createProject = async (req, res, next) => {
  try {
    const project = await projectService.createProject(req.body, req.user._id);
    res.status(201).json({ success: true, data: project });
  } catch (error) { next(error); }
};

export const updateProject = async (req, res, next) => {
  try {
    const { id } = req.params;
    const project = await projectService.updateProject(id, req.body, req.user._id);
    if (!project) return res.status(404).json({ success: false, message: 'Project not found' });
    res.json({ success: true, data: project });
  } catch (error) { next(error); }
};

export const deleteProject = async (req, res, next) => {
  try {
    const { id } = req.params;
    const deleted = await projectService.deleteProject(id, req.user._id);
    if (!deleted) return res.status(404).json({ success: false, message: 'Project not found' });
    res.json({ success: true, message: 'Project deleted' });
  } catch (error) { next(error); }
};