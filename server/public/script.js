const STATUS_FREE = "свободен";
const STATUS_BUSY = "занят";

function getStatusText(isFree) {
  let statusText = STATUS_BUSY;
  if (isFree) {
    statusText = STATUS_FREE;
  }
  return statusText;
}

const bikes = [
  { name: "Городской Classic", type: "городской", pricePerHour: 150, isFree: true },
  { name: "Городской Comfort", type: "городской", pricePerHour: 200, isFree: false },
  { name: "Горный Trail", type: "горный", pricePerHour: 250, isFree: true },
  { name: "Горный Pro", type: "горный", pricePerHour: 350, isFree: true },
  { name: "Детский Junior", type: "детский", pricePerHour: 100, isFree: false },
  { name: "Детский Mini", type: "детский", pricePerHour: 80, isFree: true }
];

function findFreeBike(type) {
  let foundBike = null;
  let isSearching = true;
  let i = 0;

  while (isSearching && i < bikes.length) {
    if (bikes[i].type === type && bikes[i].isFree) {
      foundBike = bikes[i];
      isSearching = false;
    }
    i = i + 1;
  }

  return foundBike;
}

const SHORT_RENT_FROM_HOURS = 2;
const LONG_RENT_FROM_HOURS = 4;
const DISCOUNT_NONE = 0;
const DISCOUNT_SHORT = 10;
const DISCOUNT_LONG = 20;

function getDiscountPercent(hours) {
  let discount = DISCOUNT_NONE;

  if (hours >= LONG_RENT_FROM_HOURS) {
    discount = DISCOUNT_LONG;
  } else if (hours >= SHORT_RENT_FROM_HOURS) {
    discount = DISCOUNT_SHORT;
  }

  return discount;
}

const PERCENT_TOTAL = 100;
const WEEKEND_EXTRA = 100;
const HELMET_PRICE = 50;
const DAY_WEEKEND = "выходной";
const HELMET_YES = "да";

function calculateTotalPrice(pricePerHour, hours, day, helmet) {
  const discount = getDiscountPercent(hours);
  const basePrice = pricePerHour * hours;
  let total = basePrice * (PERCENT_TOTAL - discount) / PERCENT_TOTAL;

  if (day === DAY_WEEKEND) {
    total = total + WEEKEND_EXTRA;
  }
  if (helmet === HELMET_YES) {
    total = total + HELMET_PRICE;
  }

  return total;
}

const MIN_NAME_LENGTH = 2;
const MIN_HOURS = 1;
const MAX_HOURS = 8;

function checkBooking(name, hours, type) {
  let errorText = "";

  if (name.trim().length < MIN_NAME_LENGTH) {
    errorText = `имя должно быть не короче ${MIN_NAME_LENGTH} символов`;
  } else if (Number.isInteger(hours) === false || hours < MIN_HOURS || hours > MAX_HOURS) {
    errorText = `часов должно быть целое число от ${MIN_HOURS} до ${MAX_HOURS}`;
  } else if (findFreeBike(type) === null) {
    errorText = `нет свободного велосипеда типа «${type}»`;
  }

  return errorText;
}

const NO_NAME_TEXT = "(без имени)";

function processBooking(booking) {
  const hours = Number(booking.hours);
  const errorText = checkBooking(booking.name, hours, booking.type);

  let nameForLog = booking.name;
  if (booking.name.trim() === "") {
    nameForLog = NO_NAME_TEXT;
  }

  let result = "";
  if (errorText !== "") {
    result = `${nameForLog}: ошибка, ${errorText}`;
  } else {
    const bike = findFreeBike(booking.type);
    const total = calculateTotalPrice(bike.pricePerHour, hours, booking.day, booking.helmet);
    result = `${nameForLog}: ${bike.name}, ${hours} ч, итого ${total} ₽`;
  }

  return result;
}

console.log("=== Велосипеды проката ===");

let freeCount = 0;
for (let i = 0; i < bikes.length; i++) {
  const bike = bikes[i];
  const statusText = getStatusText(bike.isFree);
  console.log(`${i + 1}. ${bike.name} - ${bike.pricePerHour} ₽/ч - ${statusText}`);

  if (bike.isFree) {
    freeCount = freeCount + 1;
  }
}
console.log(`Сейчас свободно: ${freeCount} из ${bikes.length}`);

const bookings = [
  { name: "Ольга", type: "городской", hours: "3", day: "будни", helmet: "нет" },
  { name: "Денис", type: "горный", hours: "5", day: "выходной", helmet: "да" },
  { name: "Аня", type: "детский", hours: "2", day: "будни", helmet: "да" },
  { name: "", type: "горный", hours: "2", day: "будни", helmet: "нет" },
  { name: "Игорь", type: "горный", hours: "10", day: "будни", helmet: "нет" },
  { name: "Светлана", type: "тандем", hours: "1", day: "будни", helmet: "нет" }
];

console.log("");
console.log("=== Заявки ===");

for (let i = 0; i < bookings.length; i++) {
  console.log(`${i + 1}. ${processBooking(bookings[i])}`);
}

const GIFT_CERTIFICATE = 1000;

console.log("");
console.log(`=== Сертификат на ${GIFT_CERTIFICATE} ₽ (Городской Classic, без скидок) ===`);

const classicBike = bikes[0];
let certificateLeft = GIFT_CERTIFICATE;
let paidHours = 0;
let spentSum = 0;

while (certificateLeft >= classicBike.pricePerHour) {
  paidHours = paidHours + 1;
  spentSum = spentSum + classicBike.pricePerHour;
  certificateLeft = certificateLeft - classicBike.pricePerHour;
  console.log(`После ${paidHours} ч: потрачено ${spentSum} ₽`);
}

console.log(`Полных часов можно оплатить: ${paidHours}`);
console.log(`Остаток сертификата: ${certificateLeft} ₽`);
