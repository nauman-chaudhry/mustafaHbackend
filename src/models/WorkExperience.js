import mongoose from 'mongoose';

const workExperienceSchema = new mongoose.Schema({
  title: { type: String, required: true },
  organization: { type: String, required: true },
  location: { type: String },
  yearFrom: { type: String, required: true },
  yearTo: { type: String },
  isCurrent: { type: Boolean, default: false },
  description: { type: String }
}, {
  timestamps: true
});

export default mongoose.model('WorkExperience', workExperienceSchema);

