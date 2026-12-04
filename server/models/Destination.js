const mongoose = require('mongoose');

const REGIONS = [
  'Gilgit-Baltistan',
  'Punjab',
  'Khyber Pakhtunkhwa',
  'Sindh',
  'Balochistan',
  'Azad Kashmir',
  'Islamabad',
];

const destinationSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Destination name is required'],
      unique: true,
      trim: true,
      minlength: [2, 'Name must be at least 2 characters'],
    },
    region: { type: String, enum: { values: REGIONS, message: 'Invalid region' }, required: [true, 'Region is required'] },
    // Relationship: destination -> category
    category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: [true, 'Category is required'] },
    description: { type: String, required: [true, 'Description is required'], minlength: [20, 'Description must be at least 20 characters'] },
    image: { type: String, default: '' },
    attractions: [{ type: String, trim: true }],
    activities: [{ type: String, trim: true }],
    estimatedCost: { type: Number, min: [0, 'Cost cannot be negative'], default: 0 }, // PKR per person per day
  },
  { timestamps: true }
);

module.exports = mongoose.model('Destination', destinationSchema);
module.exports.REGIONS = REGIONS;
