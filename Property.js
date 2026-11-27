const mongoose = require('mongoose');

const PropertySchema = new mongoose.Schema({
    title:     { type: String, required: true },
    city:      { type: String, required: true },
    type:      { type: String, enum: ['buy', 'rent'], required: true },
    price:     { type: String, required: true },
    rooms:     { type: Number, required: true },
    area:      { type: Number, required: true },
    image:     { type: String, default: '' },  // base64 یا URL
    desc:      { type: String, default: '' },
    badge:     { type: String, default: 'فروش' },
    owner:     { type: String, required: true }, // شماره یا ایمیل
    ownerType: { type: String, enum: ['phone', 'email'], required: true },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Property', PropertySchema);