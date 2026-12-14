const express = require("express");
const path = require("node:path");
const bikes = require("./bikes");

require("dotenv").config();

const server = express();
const port = Number(process.env.PORT);
const publicDir = path.join(__dirname, "public");

server.use(express.json());
server.use(express.static(publicDir, { index: false }));

server.get("/", (request, response) => {
  response.sendFile(path.join(publicDir, "index.html"));
});

server.get("/bikes", (request, response) => {
  const { type } = request.query;
  const result = type === undefined ? bikes : bikes.filter((bike) => bike.type === type);

  response.status(200).json(result);
});

server.get("/bikes/:id", (request, response) => {
  const bike = bikes.find((item) => String(item.id) === request.params.id);

  if (!bike) {
    return response.status(404).json({ message: "Велосипед не найден" });
  }

  return response.status(200).json(bike);
});

server.listen(port, () => {
  console.log(`Express запущен на http://localhost:${port}`);
});