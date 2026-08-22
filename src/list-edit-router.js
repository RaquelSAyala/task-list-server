const { Router } = require("express");
const { tasks, getNextId } = require("./tasks-store.js");

const router = Router();

function findTaskIndexById(id) {
  return tasks.findIndex((task) => task.id === Number(id));
}

function parseCompletedValue(value, fallback = false) {
  if (value === undefined) {
    return fallback;
  }

  if (typeof value === "boolean") {
    return value;
  }

  if (typeof value === "string") {
    if (value.toLowerCase() === "true") {
      return true;
    }

    if (value.toLowerCase() === "false") {
      return false;
    }
  }

  return Boolean(value);
}

router.post("/", function (req, res) {
  const { title, completed = false } = req.body;

  if (!title) {
    return res.status(400).json({ message: "El campo title es obligatorio" });
  }

  const task = {
    id: getNextId(),
    title,
    completed: parseCompletedValue(completed),
  };

  tasks.push(task);

  res.status(201).json({ task });
});

router.delete("/:id", function (req, res) {
  const taskIndex = findTaskIndexById(req.params.id);

  if (taskIndex === -1) {
    return res.status(404).json({ message: "Tarea no encontrada" });
  }

  const [deletedTask] = tasks.splice(taskIndex, 1);

  res.json({ task: deletedTask });
});

function updateTask(req, res) {
  const taskIndex = findTaskIndexById(req.params.id);

  if (taskIndex === -1) {
    return res.status(404).json({ message: "Tarea no encontrada" });
  }

  const currentTask = tasks[taskIndex];
  const { title, completed } = req.body;

  if (title !== undefined) {
    currentTask.title = title;
  }

  if (completed !== undefined) {
    currentTask.completed = parseCompletedValue(completed, currentTask.completed);
  }

  res.json({ task: currentTask });
}

router.put("/:id", updateTask);
router.patch("/:id", updateTask);

module.exports = router;