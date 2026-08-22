const { Router } = require("express");
const router = Router();

router.get("/", function (req, res) {
  res.send("Ruta clientes");
});

router.get("/list/:limit", function (req, res) {
  const limit = req.params.limit;
  res.send(`Listado de ${limit} autos`);
});

router.get("/filter", function (req, res) {
  const query = req.query;
  const filter = query.filter;

  res.send(`Resultados filtrados por ${filter}`);
});

module.exports = router;
