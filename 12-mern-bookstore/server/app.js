require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

const Book = mongoose.model('Book', new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  author: { type: String, required: true, trim: true },
  isbn: { type: String, required: true, unique: true },
  price: { type: Number, required: true, min: 0 },
  description: String
}));

app.get('/api/books', async (req, res) => res.json(await Book.find().sort({ title: 1 })));
app.get('/api/books/:id', async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    return book ? res.json(book) : res.status(404).json({ message: 'Not found' });
  } catch (error) { res.status(400).json({ message: 'Invalid ID' }); }
});
app.post('/api/books', async (req, res) => {
  try { res.status(201).json(await Book.create(req.body)); }
  catch (error) { res.status(400).json({ message: error.message }); }
});
app.put('/api/books/:id', async (req, res) => {
  try {
    const book = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    return book ? res.json(book) : res.status(404).json({ message: 'Not found' });
  } catch (error) { res.status(400).json({ message: error.message }); }
});
app.delete('/api/books/:id', async (req, res) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);
    return book ? res.json({ message: 'Deleted' }) : res.status(404).json({ message: 'Not found' });
  } catch (error) { res.status(400).json({ message: 'Invalid ID' }); }
});

mongoose.connect(process.env.MONGO_URI)
  .then(() => app.listen(process.env.PORT || 5000, () => console.log('Book API on port 5000')))
  .catch(console.error);
