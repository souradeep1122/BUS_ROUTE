const fs = require("fs");
const path = require("path");

function fetchBusData() {
  const filePath = path.join(__dirname, "..", "json", "busData.json");

  try {
    const data = fs.readFileSync(filePath, "utf8");
    const busData = JSON.parse(data);
    return busData;
  } catch (err) {
    console.error("Error reading/parsing JSON file:", err);
    return []; // Return empty array on error
  }
}

module.exports = fetchBusData;
