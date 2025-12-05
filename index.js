const express = require("express");

const app = express();
app.use(express.json());

let cafes = [
  { id: 1, nombre: "Espresso" },
  { id: 2, nombre: "Americano" },
  { id: 3, nombre: "Cappuccino" }
];

app.get("/cafes", (req, res) => {
  res.status(200).json(cafes);
});

app.post("/cafes", (req, res) => {
  const nuevoCafe = req.body;
  cafes.push(nuevoCafe);
  res.status(201).json({ message: "Café agregado correctamente", cafes });
});

app.delete("/cafes/:id", (req, res) => {
  const id = Number(req.params.id);
  const existe = cafes.some((cafe) => cafe.id === id);

  if (!existe) {
    return res.status(404).json({ error: "No existe un café con ese ID" });
  }

  cafes = cafes.filter((cafe) => cafe.id !== id);
  res.json({ message: "Café eliminado con éxito", cafes });
});

app.put("/cafes/:id", (req, res) => {
  const idParams = Number(req.params.id);
  const { id, nombre } = req.body;

  if (id !== idParams) {
    return res.status(400).json({ error: "El ID del parámetro y del cuerpo no coinciden" });
  }

  const index = cafes.findIndex((cafe) => cafe.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "No existe un café con ese ID" });
  }

  cafes[index] = { id, nombre };
  res.json({ message: "Café actualizado correctamente", cafe: cafes[index] });
});

if (require.main === module) {
  app.listen(3000, () => console.log("☕ Servidor en http://localhost:3000"));
}

module.exports = app;
