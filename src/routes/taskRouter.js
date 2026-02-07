import express from "express";
import { Task, zTaskSchema } from "../models/taskModel.js";

const router = express.Router();

router.get("/task", async (req, res) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });
    res.status(200).json({
      message: "task found",
      data: tasks,
    });
  } catch (error) {
    return res.status(400).json({
      message: "something went wrong",
      error: error.message,
    });
  }
});

router.post("/task", async (req, res) => {
  try {
    const data = req.body;
    const validate = zTaskSchema.safeParse(data);
    if (!validate.success) {
      return res.status(400).json({
        message: "invalid data",
        error: validate.error,
      });
    }
    const task = new Task(validate.data);
    await task.save();

    res.status(201).json({
      message: "Added successfully",
      data: task,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error adding task",
      error: error.message,
    });
  }
});

router.put("/task/:id", async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(404).json({
        message: "invalid id",
      });
    }
    const data = req.body;
    if(!data || Object.keys(data).length === 0){
        return res.status(400).json({
            message: 'not found date to update'
        })
    }
    const zTaskUpdateSchema = zTaskSchema.partial()
    const validate = zTaskUpdateSchema.safeParse(data);
    if (!validate.success) {
      return res.status(400).json({
        message: "invalid data",
        error: validate.error,
      });
    }
    const task = await Task.findByIdAndUpdate(id, validate.data, { new: true , runValidators:true});
    if (!task) {
      return res.status(404).json({
        message: "task not found",
      });
    }
    res.status(200).json({
      message: "task updated successfully",
      data: task,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error updating task",
      error: error.message,
    });
  }
});

router.delete("/task/:id", async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({
        message: "invalid id",
      });
    }
    await Task.findByIdAndDelete(id);
    return res.status(200).json({
      message: "task deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      message: "Erro deleting task",
      error: error.message,
    });
  }
});

export default router;
