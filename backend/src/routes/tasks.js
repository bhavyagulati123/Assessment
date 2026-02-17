const express = require("express");
const auth = require("../middleware/auth");
const Task = require("../models/Task");
const { createTaskSchema, updateTaskSchema } = require("../validators/task");

const router = express.Router();

router.use(auth);

router.get("/", async (req, res, next) => {
  try {
    const { search, status } = req.query;
    const query = { user: req.userId };

    if (status === "completed") {
      query.completed = true;
    }
    if (status === "pending") {
      query.completed = false;
    }

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
      ];
    }

    const tasks = await Task.find(query).sort({ createdAt: -1 });
    return res.json(tasks);
  } catch (error) {
    return next(error);
  }
});

router.post("/", async (req, res, next) => {
  try {
    const parsed = createTaskSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ message: parsed.error.issues[0].message });
    }

    const task = await Task.create({ ...parsed.data, user: req.userId });
    return res.status(201).json(task);
  } catch (error) {
    return next(error);
  }
});

router.put("/:id", async (req, res, next) => {
  try {
    const parsed = updateTaskSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ message: parsed.error.issues[0].message });
    }

    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, user: req.userId },
      parsed.data,
      { new: true, runValidators: true }
    );

    if (!task) {
      return res.status(404).json({ message: "Task not found." });
    }

    return res.json(task);
  } catch (error) {
    return next(error);
  }
});

router.delete("/:id", async (req, res, next) => {
  try {
    const task = await Task.findOneAndDelete({
      _id: req.params.id,
      user: req.userId,
    });

    if (!task) {
      return res.status(404).json({ message: "Task not found." });
    }

    return res.json({ message: "Task deleted." });
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
