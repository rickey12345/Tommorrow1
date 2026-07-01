import mongoose from 'mongoose';

const runSchema = new mongoose.Schema({
  projectId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Project',
    required: true
  },
  runId: {
    type: String,
    required: true,
    unique: true
  },
  code: {
    type: String,
    required: true
  },
  language: {
    type: String,
    required: true
  },
  input: {
    type: String,
    default: ''
  },
  output: {
    type: String,
    default: ''
  },
  error: {
    type: String,
    default: ''
  },
  executionTime: {
    type: Number,
    default: 0
  },
  status: {
    type: String,
    enum: ['success', 'error', 'timeout'],
    default: 'success'
  },
  executedAt: {
    type: Date,
    default: Date.now
  }
});

// Indexes
runSchema.index({ projectId: 1 });
runSchema.index({ runId: 1 });
runSchema.index({ executedAt: -1 });

export const Run = mongoose.model('Run', runSchema);