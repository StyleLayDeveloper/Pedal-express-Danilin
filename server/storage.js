const fs = require("node:fs");
const path = require("node:path");

const rentalsPath = path.join(__dirname, "data", "rentals.json");

function loadRentals() {
  const contents = fs.readFileSync(rentalsPath, "utf8");
  return JSON.parse(contents);
}

function saveRentals(rentals) {
  const contents = JSON.stringify(rentals, null, 2) + "\n";
  const temporaryPath = `${rentalsPath}.tmp`;

  fs.writeFileSync(temporaryPath, contents, "utf8");
  fs.renameSync(temporaryPath, rentalsPath);
}

module.exports = { loadRentals, saveRentals };