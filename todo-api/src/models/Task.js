const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: [100, 'Title cannot be longer than 100 characters'],
    },
    description: { type: String, trim: true },
    isCompleted: { type: Boolean, default: false },
    dueDate: { type: Date },
  },
  {
    timestamps: true, // adds createdAt and updatedAt automatically
    toJSON: {
      virtuals: true, // include the string "id" virtual
      versionKey: false,
      transform: (doc, ret) => { delete ret._id; }, // expose the "id" virtual instead
    },
  }
);

module.exports = mongoose.model('Task', taskSchema);
