import mongoose from 'mongoose';

const statSchema = new mongoose.Schema({
  label: { type: String, required: true },
  value: { type: String, required: true },
  icon: { type: String }
});

const specialtySchema = new mongoose.Schema({
  name: { type: String, required: true }
});

const heroSchema = new mongoose.Schema({
  title: { type: String, required: true },
  subtitle: { type: String, required: true },
  bio: { type: String, required: true },
  image: { type: String }, // base64 encoded image
  stats: [statSchema],
  specialties: [specialtySchema],
  badge: { type: String, default: 'Board Certified' }
}, {
  timestamps: true
});

export default mongoose.model('Hero', heroSchema);

