import mongoose from 'mongoose';
import Task from './Task.js';

const projectSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please add a project name'],
      trim: true
    },
    description: {
      type: String,
      required: [true, 'Please add a description'],
      trim: true
    },
    status: {
      type: String,
      enum: ['active', 'completed', 'on-hold'],
      default: 'active'
    },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    members: {
      type: [
        {
          user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User'
          },
          role: {
            type: String,
            enum: ['admin', 'member'],
            default: 'member'
          }
        }
      ],
      default: []
    }
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
  }
);

// 📌 Virtual populate for tasks
projectSchema.virtual('tasks', {
  ref: 'Task',
  localField: '_id',
  foreignField: 'project'
});

// 🔥 Cascade delete tasks when project is deleted
projectSchema.pre('deleteOne', { document: true, query: false }, async function (next) {
  await Task.deleteMany({ project: this._id });
  next();
});

const Project = mongoose.model('Project', projectSchema);
export default Project;
