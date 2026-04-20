import express from 'express';
import Contact from '../models/Contact.js';

const router = express.Router();

// @route   POST /api/contact
// @desc    Submit a contact form message
router.post('/', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Please provide all required fields' });
    }

    const newContact = new Contact({
      name,
      email,
      subject: subject || 'General Inquiry',
      message
    });

    const savedContact = await newContact.save();
    res.status(201).json({ success: true, data: savedContact, message: 'Message sent successfully!' });

  } catch (error) {
    console.error('Error saving contact request:', error);
    res.status(500).json({ error: 'Server error, could not send message.' });
  }
});

// @route   GET /api/contact
// @desc    Get all contact messages (Admin)
router.get('/', async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: contacts });
  } catch (error) {
    res.status(500).json({ error: 'Server error fetching contacts.' });
  }
});

// @route   DELETE /api/contact/:id
// @desc    Delete a contact message (Admin)
router.delete('/:id', async (req, res) => {
  try {
    const contact = await Contact.findByIdAndDelete(req.params.id);
    if (!contact) {
      return res.status(404).json({ error: 'Message not found' });
    }
    res.status(200).json({ success: true, message: 'Message deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Server error deleting message.' });
  }
});

export default router;
