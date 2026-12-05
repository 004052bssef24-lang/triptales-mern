const mongoose = require('mongoose');

const money = { type: Number, min: [0, 'Amount cannot be negative'], default: 0 };

const tripSchema = new mongoose.Schema(
  {
    // Relationships: trip -> user, trip -> destination
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    destination: { type: mongoose.Schema.Types.ObjectId, ref: 'Destination', required: [true, 'Destination is required'] },
    name: { type: String, required: [true, 'Trip name is required'], trim: true, minlength: [2, 'Trip name must be at least 2 characters'] },
    startDate: { type: Date, required: [true, 'Start date is required'] },
    endDate: { type: Date, required: [true, 'End date is required'] },
    travellers: { type: Number, required: true, min: [1, 'At least 1 traveller'], default: 1 },
    itinerary: [
      {
        day: { type: Number, required: true, min: 1 },
        activity: { type: String, required: true, trim: true },
      },
    ],
    budget: { transport: money, accommodation: money, food: money, activities: money },
  },
  { timestamps: true, toJSON: { virtuals: true }, toObject: { virtuals: true } }
);

tripSchema.virtual('totalCost').get(function () {
  const b = this.budget || {};
  return (b.transport || 0) + (b.accommodation || 0) + (b.food || 0) + (b.activities || 0);
});
tripSchema.virtual('costPerTraveller').get(function () {
  return this.travellers ? Math.round(this.totalCost / this.travellers) : 0;
});

module.exports = mongoose.model('Trip', tripSchema);
