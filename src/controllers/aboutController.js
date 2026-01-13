import About from '../models/About.js';

export const getAbout = async (req, res) => {
  try {
    let about = await About.findOne();
    if (!about) {
      return res.status(404).json({ error: 'About content not found' });
    }
    res.json(about);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updateAbout = async (req, res) => {
  try {
    let about = await About.findOne();
    if (!about) {
      about = new About(req.body);
      await about.save();
    } else {
      Object.assign(about, req.body);
      await about.save();
    }
    res.json(about);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

