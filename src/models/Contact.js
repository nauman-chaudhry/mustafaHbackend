import mongoose from 'mongoose';

const socialLinkSchema = new mongoose.Schema({
  platform: { type: String, required: true },
  url: { type: String, required: true }
});

const contactSchema = new mongoose.Schema({
  email: { type: String, required: true },
  phone: { type: String },
  address: { type: String },
  socialLinks: [socialLinkSchema]
}, {
  timestamps: true
});

export default mongoose.model('Contact', contactSchema);

