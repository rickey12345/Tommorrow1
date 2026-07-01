import mongoose from 'mongoose';

const fileSchema = new mongoose.Schema({
  projectId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Project',
    required: true
  },
  name: {
    type: String,
    required: true
  },
  path: {
    type: String,
    required: true
  },
  content: {
    type: String,
    default: ''
  },
  language: {
    type: String,
    default: 'plaintext'
  },
  size: {
    type: Number,
    default: 0
  },
  isBinary: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Indexes
fileSchema.index({ projectId: 1, path: 1 });
fileSchema.index({ projectId: 1, name: 1 });

// Pre-save middleware
fileSchema.pre('save', function(next) {
  this.size = Buffer.byteLength(this.content, 'utf8');
  this.updatedAt = Date.now();
  next();
});

export const File = mongoose.model('File', fileSchema);