const express = require('express');
const Profile = require('../models/Profile');
const auth = require('../middleware/authMiddleware');

const router = express.Router();

router.use(auth);

router.get('/me', async (req, res) => {
  try {
    const profile = await Profile.findOne({ where: { userId: req.user.id } });
    if (!profile) return res.status(404).json({ message: 'Profile not found' });
    res.json(profile);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.put('/', async (req, res) => {
  try {
    const update = {};
    const fields = ['fullName', 'shippingAddress', 'billingAddress', 'phone'];
    for (const f of fields) if (req.body[f] !== undefined) update[f] = req.body[f];
    
    let profile = await Profile.findOne({ where: { userId: req.user.id } });
    if (profile) {
      await profile.update(update);
    } else {
      profile = await Profile.create({ userId: req.user.id, ...update });
    }
    res.json(profile);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
