import mongoose from 'mongoose';

const settingsSchema = new mongoose.Schema({
  siteTitle: { type: String, default: 'Dr. Mustafa A. Hammad, MD' },
  metaDescription: { type: String },
  footerText: { type: String, default: '© 2025 Dr. Mustafa A. Hammad, MD. All rights reserved.' }
}, {
  timestamps: true
});

export default mongoose.model('Settings', settingsSchema);

