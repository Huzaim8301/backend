import express from "express";
import Task from "../models/Task.js";

const router = express.Router();

// GET all tasks
router.get("/", async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = 5;

  const skip = (page - 1) * limit;

  const tasks = await Task.find()
  .sort({ createdAt: -1 }) 
  .skip(skip)
  .limit(limit);

  const total = await Task.countDocuments();

  res.json({
    tasks,
    total,
  });
});

// ADD task
router.post("/", async (req, res) => {
  const newTask = new Task({
    title: req.body.title,
  });

  const saved = await newTask.save();
  res.json(saved);
});

router.delete("/deleteAll", async (req, res) => {
  try {
    await Task.deleteMany({});
    
    res.json({ message: "All tasks deleted" });
  } catch (error) {
      console.log(error); 
    res.status(500).json({ error: "Failed to delete all tasks" });
  }
});

// DELETE task
router.delete("/:id", async (req, res) => {
  console.log('hi')
  await Task.findByIdAndDelete(req.params.id);
  res.json({ message: "Task deleted" });
});


router.put("/:id", async (req, res) => {
  try {
    const { title, completed } = req.body;
    
    const updatedTask = await Task.findByIdAndUpdate(
      req.params.id,
      { title, completed }, // Explicitly pass the fields
      { new: true }
    );

    res.json(updatedTask);
  } catch (error) {
    res.status(500).json({ error: "Update failed" });
  }
});



export default router;