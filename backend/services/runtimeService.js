import { exec } from 'child_process';
import fs from 'fs-extra';
import path from 'path';
import { fileURLToPath } from 'url';
import { v4 as uuidv4 } from 'uuid';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const TEMP_DIR = path.join(__dirname, '../../temp');
fs.ensureDirSync(TEMP_DIR);

const runs = [];

export const runtimeService = {
  execute: async (code, language = 'javascript', input = '', userId = null) => {
    const runId = uuidv4();
    const runDir = path.join(TEMP_DIR, runId);
    try {
      await fs.ensureDir(runDir);
      let filename, command;
      switch (language.toLowerCase()) {
        case 'javascript':
        case 'js':
          filename = 'script.js';
          await fs.writeFile(path.join(runDir, filename), code);
          command = `node ${filename}`;
          break;
        case 'python':
        case 'py':
          filename = 'script.py';
          await fs.writeFile(path.join(runDir, filename), code);
          command = `python ${filename}`;
          break;
        case 'powershell':
        case 'shell':
          filename = 'command.ps1';
          await fs.writeFile(path.join(runDir, filename), code);
          command = `powershell.exe -NoProfile -ExecutionPolicy Bypass -File ${filename}`;
          break;
        default:
          return { id: runId, output: code, error: null, executionTime: 0, status: 'success', executedAt: new Date().toISOString(), userId };
      }
      const start = Date.now();
      const result = await new Promise((resolve) => {
        exec(command, { cwd: runDir, timeout: 10000 }, (err, stdout, stderr) => {
          resolve({ error: err, stdout, stderr });
        });
      });
      const execTime = Date.now() - start;
      const run = {
        id: runId,
        userId,
        code,
        language,
        input,
        output: result.stdout || 'No output',
        error: result.stderr || (result.error ? result.error.message : null),
        executionTime: execTime,
        status: result.error ? 'error' : 'success',
        executedAt: new Date().toISOString()
      };
      runs.push(run);
      return run;
    } catch (e) {
      return {
        id: runId,
        userId,
        code,
        language,
        input,
        output: '',
        error: e.message || 'Execution failed',
        executionTime: 0,
        status: 'error',
        executedAt: new Date().toISOString()
      };
    } finally {
      await fs.remove(runDir).catch(() => {});
    }
  },
  getHistory: async (userId) => runs.filter(r => r.userId === userId),
  getRun: async (id, userId) => runs.find(r => r.id === id && r.userId === userId) || null,
  deleteRun: async (id, userId) => {
    const idx = runs.findIndex(r => r.id === id && r.userId === userId);
    if (idx !== -1) runs.splice(idx, 1);
  }
};