
const User = require('../models/user.model');

exports.createUser = async (req, res) => {
  try {
    const payload = req.body;
    const user = await User.create(payload);
    res.status(201).json(user);
  } catch (err) {
    console.error('createUser error:', err);
    res.status(400).json({ error: err.message || 'Create failed' });
  }
};

exports.getUsers = async (req, res) => {
  try {
    const users = await User.find().sort({ createdAt: -1 }).limit(50);
    res.json(users);
  } catch (err) {
    console.error('getUsers error:', err);
    res.status(500).json({ error: 'Server error' });
  }
};

exports.getUser = async (req, res) => {
  try {
    const u = await User.findById(req.params.id);
    if (!u) return res.status(404).json({ error: 'User not found' });
    res.json(u);
  } catch (err) {
    console.error('getUser error:', err);
    res.status(500).json({ error: 'Server error' });
  }
};
