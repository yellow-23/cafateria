const request = require("supertest");
const app = require("./index");

describe("Cafetería Nanacao API", () => {
  describe("GET /cafes", () => {
    it("retorna status 200 y un arreglo con al menos 1 objeto", async () => {
      const response = await request(app).get("/cafes");

      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
      expect(response.body.length).toBeGreaterThanOrEqual(1);
      expect(typeof response.body[0]).toBe("object");
    });
  });

  describe("DELETE /cafes/:id", () => {
    it("retorna status 404 al eliminar un café con ID inexistente", async () => {
      const response = await request(app).delete("/cafes/9999");

      expect(response.status).toBe(404);
      expect(response.body.error).toBeDefined();
    });
  });

  describe("POST /cafes", () => {
    it("agrega un nuevo café y retorna status 201", async () => {
      const nuevoCafe = { id: 5, nombre: "Mocha" };

      const response = await request(app)
        .post("/cafes")
        .send(nuevoCafe)
        .set("Content-Type", "application/json");

      expect(response.status).toBe(201);
      expect(response.body.cafes).toContainEqual(nuevoCafe);
    });
  });

  describe("PUT /cafes/:id", () => {
    it("retorna status 400 si el ID del parámetro no coincide con el del body", async () => {
      const response = await request(app)
        .put("/cafes/1")
        .send({ id: 999, nombre: "Café Modificado" })
        .set("Content-Type", "application/json");

      expect(response.status).toBe(400);
      expect(response.body.error).toBeDefined();
    });
  });
});
