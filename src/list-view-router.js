const { Router } = require("express");
const { tasks } = require("./tasks-store.js");

const router = Router();

function findTaskById(id) {
  return tasks.find((task) => task.id === Number(id));
}

function filterTasksByState(state) {
  const normalizedState = typeof state === "string" ? state.toLowerCase() : state;

  if (normalizedState === "completed" || normalizedState === "complete" || normalizedState === true) {
    return tasks.filter((task) => task.completed);
  }

  if (normalizedState === "incomplete" || normalizedState === "pending" || normalizedState === false) {
    return tasks.filter((task) => !task.completed);
  }

  return null;
}

router.get("/", function (req, res) {
  res.json({ tasks });
});

router.get("/filter/:state", function (req, res) {
  const filteredTasks = filterTasksByState(req.params.state);

  if (!filteredTasks) {
    return res.status(400).json({ message: "Usa completed o incomplete para filtrar" });
  }

  res.json({ tasks: filteredTasks });
});

router.get("/filter", function (req, res) {
  const state = req.query.state ?? req.query.filter ?? req.query.completed;
  const filteredTasks = filterTasksByState(state);

  if (!filteredTasks) {
    return res.status(400).json({ message: "Usa state=completed o state=incomplete" });
  }

  res.json({ tasks: filteredTasks });
});

router.get("/:id", function (req, res) {
  const task = findTaskById(req.params.id);

  if (!task) {
    return res.status(404).json({ message: "Tarea no encontrada" });
  }

  res.json({ task });
});

module.exports = router;