import mongoose from 'mongoose';

const linkSchema = new mongoose.Schema({
  text: { type: String, required: true },
  url: { type: String, required: true }
});

const newsSchema = new mongoose.Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
  date: { type: Date, default: Date.now },
  type: { type: String, enum: ['notice', 'news'], default: 'news' },
  links: [linkSchema]
}, {
  timestamps: true
});

export default mongoose.model('News', newsSchema);

