import Contact from '../models/Contact.js';
import ContactSubmission from '../models/ContactSubmission.js';

export const getContact = async (req, res) => {
  try {
    let contact = await Contact.findOne();
    if (!contact) {
      return res.status(404).json({ error: 'Contact information not found' });
    }
    res.json(contact);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const submitContact = async (req, res) => {
  try {
    const submission = new ContactSubmission(req.body);
    await submission.save();
    res.json({ message: 'Contact form submitted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updateContact = async (req, res) => {
  try {
    let contact = await Contact.findOne();
    if (!contact) {
      contact = new Contact(req.body);
      await contact.save();
    } else {
      Object.assign(contact, req.body);
      await contact.save();
    }
    res.json(contact);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

