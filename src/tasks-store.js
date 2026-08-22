const tasks = [
  { id: 1, title: "Estudiar Express Router", completed: true },
  { id: 2, title: "Crear rutas de tareas", completed: false },
  { id: 3, title: "Probar los endpoints", completed: false },
];

function getNextId() {
  return tasks.length === 0 ? 1 : Math.max(...tasks.map((task) => task.id)) + 1;
}

module.exports = {
  tasks,
  getNextId,
};