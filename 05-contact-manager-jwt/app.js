require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();
app.use(express.json());

const User = mongoose.model('User', new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }
}));

const Contact = mongoose.model('Contact', new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true }
}));

function auth(req, res, next) {
  try {
    const token = (req.headers.authorization || '').split(' ')[1];
    req.user = jwt.verify(token, process.env.JWT_SECRET).id;
    next();
  } catch {
    res.status(401).json({ message: 'Invalid or missing token' });
  }
}

app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'All fields are required' });
    }
    const hash = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hash });
    res.status(201).json({ id: user._id, message: 'Registered successfully' });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

app.post('/api/auth/login', async (req, res) => {
  const user = await User.findOne({ email: req.body.email });
  if (!user || !await bcrypt.compare(req.body.password || '', user.password)) {
    return res.status(401).json({ message: 'Wrong email or password' });
  }
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' });
  res.json({ token });
});

app.get('/api/contacts', auth, async (req, res) => {
  res.json(await Contact.find({ user: req.user }));
});

app.get('/api/contacts/:id', auth, async (req, res) => {
  const contact = await Contact.findOne({ _id: req.params.id, user: req.user });
  return contact ? res.json(contact) : res.status(404).json({ message: 'Not found' });
});

app.post('/api/contacts', auth, async (req, res) => {
  try {
    const contact = await Contact.create({ ...req.body, user: req.user });
    res.status(201).json(contact);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

app.put('/api/contacts/:id', auth, async (req, res) => {
  const contact = await Contact.findOneAndUpdate(
    { _id: req.params.id, user: req.user },
    req.body,
    { new: true, runValidators: true }
  );
  return contact ? res.json(contact) : res.status(404).json({ message: 'Not found' });
});

app.delete('/api/contacts/:id', auth, async (req, res) => {
  const contact = await Contact.findOneAndDelete({ _id: req.params.id, user: req.user });
  return contact ? res.json({ message: 'Deleted' }) : res.status(404).json({ message: 'Not found' });
});

mongoose.connect(process.env.MONGO_URI)
  .then(() => app.listen(process.env.PORT || 5000, () => console.log('Contact API on port 5000')))
  .catch(console.error);
