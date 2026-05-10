const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    vehicleModel: { type: String, required: true },
    batteryCapacity: { type: Number, required: true },
    vehicleRange: { type: Number, required: true },
    chargingDuration: { type: Number, required: true }
});

module.exports = mongoose.model('User', UserSchema);