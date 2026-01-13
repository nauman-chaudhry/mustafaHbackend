import WorkExperience from '../models/WorkExperience.js';

export const getWorkExperiences = async (req, res) => {
  try {
    const experiences = await WorkExperience.find().sort({ yearFrom: -1 });
    res.json(experiences);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const createWorkExperience = async (req, res) => {
  try {
    const experience = new WorkExperience(req.body);
    await experience.save();
    res.status(201).json(experience);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updateWorkExperience = async (req, res) => {
  try {
    const experience = await WorkExperience.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!experience) {
      return res.status(404).json({ error: 'Work experience not found' });
    }
    res.json(experience);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const deleteWorkExperience = async (req, res) => {
  try {
    const experience = await WorkExperience.findByIdAndDelete(req.params.id);
    if (!experience) {
      return res.status(404).json({ error: 'Work experience not found' });
    }
    res.json({ message: 'Work experience deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

