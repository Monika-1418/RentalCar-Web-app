require('dotenv').config();
const express = require('express');
const path = require('path');
const connectDB = require('./config/db');

const app = express();
const PORT = 8080;

// Connect to MongoDB
connectDB();

// Parse JSON bodies
app.use(express.json());

// Serve static files from frontend directory
app.use(express.static(path.join(__dirname, 'frontend')));

// API: sample cars data (previously in backend/server.js)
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

// API routes
app.get('/api/cars', (req, res) => {
    res.json(cars);
});

app.post('/api/book', (req, res) => {
    const { carName, name, email, phone, emergencyContact, tripType, pickupLocation, pickupDate, pickupTime, dropoffLocation, dropoffDate, dropoffTime, notes } = req.body;
    
    // In a real application, you would save this to a database
    const booking = {
        id: Math.random().toString(36).substr(2, 9),
        carName,
        name,
        email,
        phone,
        emergencyContact,
        tripType,
        pickupLocation,
        pickupDate,
        pickupTime,
        dropoffLocation,
        dropoffDate,
        dropoffTime,
        notes,
        bookedAt: new Date().toISOString()
    };
    
    console.log('Booking received:', booking);
    
    res.json({ 
        success: true, 
        message: `Booking confirmed for ${carName}`,
        bookingId: booking.id
    });
});

// Serve index.html for root path
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'frontend', 'index.html'));
});

// Handle 404 for other static routes
app.use((req, res) => {
    res.status(404).send('File not found');
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
