const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(bodyParser.json());
app.use(cors());

// Mock vehicle data
const vehicles = [
    {
        number: 'DL1CA1234',
        owner: 'Rahul Sharma',
        model: 'Hyundai Creta',
        year: 2020,
        color: 'White',
        insuranceValidUntil: '2024-12-31',
        lastServiceDate: '2023-11-15',
        contact: '9876543210',
        address: '123, Green Park, Delhi'
    },
    {
        number: 'HR26DQ5678',
        owner: 'Priya Singh',
        model: 'Maruti Swift',
        year: 2019,
        color: 'Red',
        insuranceValidUntil: '2024-10-30',
        lastServiceDate: '2023-12-20',
        contact: '8765432109',
        address: '456, Sector 14, Gurgaon'
    },
    {
        number: 'UP16ET9012',
        owner: 'Vikram Patel',
        model: 'Honda City',
        year: 2021,
        color: 'Silver',
        insuranceValidUntil: '2025-01-15',
        lastServiceDate: '2023-10-05',
        contact: '7654321098',
        address: '789, Gomti Nagar, Lucknow'
    },
    {
        number: 'MH02FG3456',
        owner: 'Anjali Desai',
        model: 'Tata Nexon',
        year: 2022,
        color: 'Blue',
        insuranceValidUntil: '2025-03-20',
        lastServiceDate: '2023-09-12',
        contact: '6543210987',
        address: '321, Bandra West, Mumbai'
    },
    {
        number: 'KA03HI7890',
        owner: 'Arun Kumar',
        model: 'Toyota Innova',
        year: 2018,
        color: 'Black',
        insuranceValidUntil: '2024-08-25',
        lastServiceDate: '2023-08-30',
        contact: '9432109876',
        address: '654, Koramangala, Bangalore'
    }
];

// Search endpoint
app.post('/search-vehicle', (req, res) => {
    const { number } = req.body;
    
    if (!number) {
        return res.status(400).json({ error: 'Vehicle number is required' });
    }

    const vehicle = vehicles.find(v => v.number.toLowerCase() === number.toLowerCase());
    
    if (vehicle) {
        res.json(vehicle);
    } else {
        res.status(404).json({ error: 'Vehicle not found' });
    }
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});