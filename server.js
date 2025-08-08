const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(bodyParser.json());
app.use(cors());

// Generate 50+ detailed vehicle records
const generateVehicles = () => {
  const states = ['DL', 'HR', 'UP', 'MH', 'KA', 'TN', 'AP', 'GJ', 'RJ', 'PB'];
  const letters = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'];
  const models = [
    'Maruti Swift', 'Hyundai Creta', 'Honda City', 'Tata Nexon', 
    'Toyota Innova', 'Kia Seltos', 'Mahindra Scorpio', 'MG Hector',
    'Volkswagen Polo', 'Skoda Rapid', 'Renault Kwid', 'Nissan Magnite'
  ];
  const colors = ['White', 'Silver', 'Black', 'Red', 'Blue', 'Grey', 'Brown'];
  const firstNames = ['Aarav', 'Vihaan', 'Aditya', 'Riya', 'Ananya', 'Kriti', 'Arjun', 'Ishaan'];
  const lastNames = ['Sharma', 'Patel', 'Singh', 'Kumar', 'Gupta', 'Verma', 'Malhotra'];
  const cities = {
    'DL': 'Delhi', 'HR': 'Gurgaon', 'UP': 'Lucknow', 'MH': 'Mumbai', 
    'KA': 'Bangalore', 'TN': 'Chennai', 'AP': 'Hyderabad', 'GJ': 'Ahmedabad',
    'RJ': 'Jaipur', 'PB': 'Chandigarh'
  };

  const vehicles = [];
  
  for (let i = 0; i < 500; i++) {
    const state = states[Math.floor(Math.random() * states.length)];
    const num1 = Math.floor(Math.random() * 10);
    const letter1 = letters[Math.floor(Math.random() * letters.length)];
    const letter2 = letters[Math.floor(Math.random() * letters.length)];
    const num2 = Math.floor(1000 + Math.random() * 9000);
    
    vehicles.push({
      number: `${state}${num1}${letter1}${letter2}${num2}`,
      owner: `${firstNames[Math.floor(Math.random() * firstNames.length)]} ${lastNames[Math.floor(Math.random() * lastNames.length)]}`,
      model: models[Math.floor(Math.random() * models.length)],
      year: Math.floor(2015 + Math.random() * 8), // 2015-2023
      color: colors[Math.floor(Math.random() * colors.length)],
      insuranceValidUntil: new Date(Date.now() + Math.floor(Math.random() * 365 * 24 * 60 * 60 * 1000)).toISOString().split('T')[0],
      lastServiceDate: new Date(Date.now() - Math.floor(Math.random() * 180 * 24 * 60 * 60 * 1000)).toISOString().split('T')[0],
      contact: `9${Math.floor(100000000 + Math.random() * 900000000)}`,
      address: `${Math.floor(1 + Math.random() * 500)}, ${cities[state]}`,
      fuelType: ['Petrol', 'Diesel', 'CNG'][Math.floor(Math.random() * 3)],
      transmission: ['Manual', 'Automatic'][Math.floor(Math.random() * 2)],
      seatingCapacity: [4, 5, 7, 8][Math.floor(Math.random() * 4)],
      engineCC: [998, 1197, 1498, 1998, 2199][Math.floor(Math.random() * 5)],
      mileage: `${Math.floor(10 + Math.random() * 25)} kmpl`,
      rto: `${cities[state]} RTO`,
      registrationDate: new Date(Date.now() - Math.floor(Math.random() * 5 * 365 * 24 * 60 * 60 * 1000)).toISOString().split('T')[0]
    });
  }
  
  return vehicles;
};

const vehicles = generateVehicles();

// GET endpoint (search by number as query parameter)
app.get('/vehicle', (req, res) => {
    const { number } = req.query;
    
    if (!number) {
        return res.status(400).json({ error: 'Vehicle number is required as query parameter' });
    }

    const vehicle = vehicles.find(v => v.number.toLowerCase() === number.toLowerCase());
    
    if (vehicle) {
        res.json(vehicle);
    } else {
        res.status(404).json({ error: 'Vehicle not found' });
    }
});

// POST endpoint (search by number in request body)
app.post('/vehicle', (req, res) => {
    const { number } = req.body;
    
    if (!number) {
        return res.status(400).json({ error: 'Vehicle number is required in request body' });
    }

    const vehicle = vehicles.find(v => v.number.toLowerCase() === number.toLowerCase());
    
    if (vehicle) {
        res.json(vehicle);
    } else {
        res.status(404).json({ error: 'Vehicle not found' });
    }
});

// GET all vehicles (for testing)
app.get('/all-vehicles', (req, res) => {
    res.json(vehicles);
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`Sample vehicle number to test: ${vehicles[0].number}`);
});