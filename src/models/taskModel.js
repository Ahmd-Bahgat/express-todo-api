import mongoose from "mongoose";
import z, { maxLength } from "zod";

export const zTaskSchema = z.object({
  title: z.string().min(1).max(100),
  description: z.string().min(1).max(500),
  complete: z.boolean().default(false),
});

const taskSchema = new mongoose.Schema({
  title: { type: String, required: true, maxlength: 100 },
  description: { type: String, required: true, maxlength: 500 },
  complete: { type: Boolean, default: false },
},{timestamps:true});

export const Task = mongoose.model("Todo", taskSchema);
