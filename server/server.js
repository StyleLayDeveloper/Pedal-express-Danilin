const express = require("express");
const path = require("node:path");
const bikes = require("./bikes");
const { loadRentals, saveRentals } = require("./storage");
const { validateRental, isBikeAvailable, calculateTotalPrice } = require("./rules");

require("dotenv").config();

const server = express();
const port = Number(process.env.PORT);
const publicDir = path.join(__dirname, "public");

server.use((request, response, next) => {
  console.log(`${request.method} ${request.originalUrl}`);
  next();
});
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

server.get("/rentals", (request, response) => {
  response.status(200).json(loadRentals());
});

server.post("/rentals", (request, response) => {
  const data = request.body ?? {};
  const { bike, message } = validateRental(data);

  if (message) {
    return response.status(400).json({ message });
  }

  const rentals = loadRentals();

  if (!isBikeAvailable(bike, rentals)) {
    return response.status(409).json({ message: "Велосипед уже занят" });
  }

  const isWeekend = data.isWeekend === true;
  const needsHelmet = data.needsHelmet === true;

  const rental = {
    id: rentals.length + 1,
    customerName: data.customerName.trim(),
    bikeId: bike.id,
    bikeName: bike.name,
    hourCount: data.hourCount,
    isWeekend,
    needsHelmet,
    totalPrice: calculateTotalPrice(bike.pricePerHour, data.hourCount, isWeekend, needsHelmet),
  };

  rentals.push(rental);
  saveRentals(rentals);

  return response.status(201).json(rental);
});

server.use((request, response) => {
  response.status(404).json({ message: "Маршрут не найден" });
});

server.use((error, request, response, next) => {
  console.error(error);

  if (response.headersSent) {
    return next(error);
  }

  return response.status(500).json({ message: "Ошибка сервера" });
});

server.listen(port, () => {
  console.log(`Express запущен на http://localhost:${port}`);
});