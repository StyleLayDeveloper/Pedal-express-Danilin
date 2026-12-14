const bikes = require("./bikes");

function validateRental(data) {
  if (typeof data.customerName !== "string" || data.customerName.trim().length < 2) {
    return { message: "Укажите имя клиента" };
  }

  if (!Number.isInteger(data.hourCount) || data.hourCount < 1 || data.hourCount > 8) {
    return { message: "Число часов: целое от 1 до 8" };
  }

  const bike = bikes.find((item) => item.id === data.bikeId);

  if (!bike) {
    return { message: "Нет такого велосипеда" };
  }

  return { bike };
}

function isBikeAvailable(bike, rentals) {
  return bike.isFree && !rentals.some((rental) => rental.bikeId === bike.id);
}

function calculateTotalPrice(pricePerHour, hourCount, isWeekend, needsHelmet) {
  let discount = 0;

  if (hourCount >= 4) {
    discount = 20;
  } else if (hourCount >= 2) {
    discount = 10;
  }

  const basePrice = pricePerHour * hourCount;
  let totalPrice = (basePrice * (100 - discount)) / 100;

  if (isWeekend) {
    totalPrice += 100;
  }

  if (needsHelmet) {
    totalPrice += 50;
  }

  return totalPrice;
}

module.exports = { validateRental, isBikeAvailable, calculateTotalPrice };