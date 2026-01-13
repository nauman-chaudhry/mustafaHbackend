import Hero from '../models/Hero.js';

export const getHero = async (req, res) => {
  try {
    let hero = await Hero.findOne();
    if (!hero) {
      return res.status(404).json({ error: 'Hero content not found' });
    }
    res.json(hero);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updateHero = async (req, res) => {
  try {
    let hero = await Hero.findOne();
    if (!hero) {
      hero = new Hero(req.body);
      await hero.save();
    } else {
      Object.assign(hero, req.body);
      await hero.save();
    }
    res.json(hero);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

