import mongoose from 'mongoose';

const experienceItemSchema = new mongoose.Schema({
  text: { type: String, required: true }
});

const aboutSchema = new mongoose.Schema({
  fullBio: { type: String, required: true },
  professionalBackground: { type: String, required: true },
  clinicalExperience: [experienceItemSchema]
}, {
  timestamps: true
});

export default mongoose.model('About', aboutSchema);

