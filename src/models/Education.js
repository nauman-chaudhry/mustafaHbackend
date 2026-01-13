import mongoose from 'mongoose';

const boardCertificationSchema = new mongoose.Schema({
  name: { type: String, required: true },
  board: { type: String, required: true }
});

const fellowshipSchema = new mongoose.Schema({
  name: { type: String, required: true },
  organization: { type: String, required: true }
});

const licenseSchema = new mongoose.Schema({
  state: { type: String, required: true },
  type: { type: String, required: true },
  yearFrom: { type: String },
  yearTo: { type: String }
});

const educationSchema = new mongoose.Schema({
  undergraduate: {
    institution: { type: String },
    degree: { type: String },
    year: { type: String },
    honors: { type: String }
  },
  medicalDegrees: [{
    institution: { type: String, required: true },
    degree: { type: String, required: true },
    year: { type: String }
  }],
  residencies: [{
    institution: { type: String, required: true },
    specialty: { type: String, required: true },
    yearFrom: { type: String },
    yearTo: { type: String }
  }],
  fellowships: [{
    institution: { type: String, required: true },
    specialty: { type: String, required: true },
    yearFrom: { type: String },
    yearTo: { type: String }
  }],
  boardCertifications: [boardCertificationSchema],
  professionalFellowships: [fellowshipSchema],
  licenses: [licenseSchema]
}, {
  timestamps: true
});

export default mongoose.model('Education', educationSchema);
