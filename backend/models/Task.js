import { Schema, model } from "mongoose";

const TaskSchema = new Schema({
  user: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  title: {
    type: String,
    required: true,
    trim: true,
  },
  description: {
    type: String,
    trim: true,
  },
  completed: {
    type: Boolean,
    default: false,
  },
  progress: {
    type: Number,
    default: 0,
    min: 0,
    max: 100,
  },
  deadline: {
    type: Date,
    required: true,
    validator: function (value) {
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      const inputDate = new Date(value);
      inputDate.setHours(0, 0, 0, 0);

      return inputDate >= today;
    },
    message: "Deadline must be in the future",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default model("Task", TaskSchema);
