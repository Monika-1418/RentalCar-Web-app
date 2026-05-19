
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());

const cars = [
  { id: 1, name: "Toyota Corolla", price: 3000, type: "Compact" },
  { id: 2, name: "Honda CR-V", price: 6000, type: "SUV" },
  { id: 3, name: "BMW 5 Series", price: 9000, type: "Luxury" },
  { id: 4, name: "Hyundai i20", price: 2500, type: "Compact" },
  { id: 5, name: "Maruti Swift", price: 2000, type: "Compact" },
  { id: 6, name: "Mahindra XUV500", price: 7000, type: "SUV" },
  { id: 7, name: "Kia Seltos", price: 5500, type: "SUV" },
  { id: 8, name: "Audi A4", price: 10000, type: "Luxury" },
  { id: 9, name: "Skoda Superb", price: 8500, type: "Luxury" },
  { id: 10, name: "Tata Nexon", price: 4500, type: "SUV" },
  { id: 11, name: "Nissan Magnite", price: 3500, type: "Compact" },
  { id: 12, name: "MG Hector", price: 6500, type: "SUV" },
  { id: 13, name: "Volkswagen Polo", price: 2800, type: "Compact" },
  { id: 14, name: "Jeep Compass", price: 7500, type: "SUV" },
  { id: 15, name: "Mercedes C-Class", price: 11000, type: "Luxury" }
];

app.get("/api/cars", (req, res) => {
  res.json(cars);
});

app.post("/api/book", (req, res) => {
  const { car, location, pickupDate, returnDate } = req.body;
  res.json({
    success: true,
    message: `Booking confirmed for ${car}`
  });
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});
