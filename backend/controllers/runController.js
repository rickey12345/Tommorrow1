import { runtimeService } from '../services/runtimeService.js';

export const executeCode = async (req, res, next) => {
  try {
    const { code, language, input } = req.body;
    if (!code) return res.status(400).json({ success: false, message: 'Code is required' });
    const result = await runtimeService.execute(code, language, input, req.user.id);
    res.json({ success: true, data: result });
  } catch (error) { next(error); }
};

export const getRuns = async (req, res, next) => {
  try {
    const runs = await runtimeService.getHistory(req.user.id);
    res.json({ success: true, data: runs });
  } catch (error) { next(error); }
};

export const getRun = async (req, res, next) => {
  try {
    const { id } = req.params;
    const run = await runtimeService.getRun(id, req.user._id);
    if (!run) return res.status(404).json({ success: false, message: 'Run not found' });
    res.json({ success: true, data: run });
  } catch (error) { next(error); }
};

export const deleteRun = async (req, res, next) => {
  try {
    const { id } = req.params;
    await runtimeService.deleteRun(id, req.user._id);
    res.json({ success: true, message: 'Run deleted' });
  } catch (error) { next(error); }
};