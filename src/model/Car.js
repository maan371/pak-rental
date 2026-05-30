import mongoose from 'mongoose';

const CarSchema = new mongoose.Schema({
  title: { type: String, required: true },         // e.g., Toyota Corolla GLi
  vendor: { type: String, required: true },        // e.g., Local Vendor / Rent-A-Car Company
  type: { type: String, required: true },          // Sedan, SUV, Hatchback
  transmission: { type: String, enum: ['Automatic', 'Manual'], default: 'Manual' },
  fuelType: { type: String, enum: ['Petrol', 'CNG', 'Hybrid', 'Diesel'] },
  features: [String],                              // ['AC', 'Bluetooth', 'Airbags']
  pricePerDay: { type: Number, required: true },   // In PKR
  city: { type: String, required: true },          // 'Lahore', 'Karachi', 'Islamabad'
  available: { type: Boolean, default: true },
  imageUrl: { type: String, required: true }
}, { timestamps: true });

export default mongoose.models.Car || mongoose.model('Car', CarSchema);