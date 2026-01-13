import Education from '../models/Education.js';

export const getEducation = async (req, res) => {
  try {
    let education = await Education.findOne();
    if (!education) {
      return res.status(404).json({ error: 'Education content not found' });
    }
    res.json(education);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updateEducation = async (req, res) => {
  try {
    let education = await Education.findOne();
    if (!education) {
      education = new Education(req.body);
      await education.save();
    } else {
      Object.assign(education, req.body);
      await education.save();
    }
    res.json(education);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

