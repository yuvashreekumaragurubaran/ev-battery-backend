// 1. IMPORT EVERYTHING FIRST
const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cors = require('cors');
require('dotenv').config();

const User = require('./models/User');

// 2. DEFINE 'app' (This fixes your error!)
const app = express();

// 3. SETUP MIDDLEWARE
app.use(express.json());
app.use(cors());

// 4. MONGODB CONNECTION
mongoose.connect(process.env.mongodb_url)
    .then(() => console.log("✅ Connected to MongoDB"))
    .catch(err => console.error("❌ Connection failed:", err.message));

// 5. NOW DEFINE YOUR ROUTES (The login route goes here)
app.post('/api/login', async (req, res) => {
    try {
        const { username, password } = req.body;
        const user = await User.findOne({ username });

        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(400).json({ message: "Invalid username or password." });
        }

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '2h' });
        
        // This is the response with vehicle details
        res.json({ 
            message: "Login successful",
            token: token,
            vehicleData: {
                model: user.vehicleModel,
                battery: user.batteryCapacity,
                range: user.vehicleRange,
                duration: user.chargingDuration
            }
        });
    } catch (err) {
        res.status(500).json({ error: "Server error" });
    }
});

// 6. START THE SERVER
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));