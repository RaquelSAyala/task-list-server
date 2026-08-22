const express = require("express");
const clientsRouter = require("./clients.js");
const listViewRouter = require("./list-view-router.js");
const listEditRouter = require("./list-edit-router.js");

const app = express();
const PORT = 3000;

app.use(express.json());

app.use("/clients", clientsRouter);
app.use("/tasks", listViewRouter);
app.use("/tasks", listEditRouter);

app.get("/", (req, res) => {
  res.send("Bienvenid@ al laboratorio de routing");
});
//Se recomienda no editar ni eliminar la instancia del servidor.
// Instancia del servidor
const server = app.listen(PORT, () => {
  console.log(`listening on port http://localhost:${PORT}`);
});

// Exportación del servidor
module.exports = server;