const express = require('express');
const app = express();
app.use(express.json());

let products = [
  { id: 1, name: 'Laptop', price: 50000 },
  { id: 2, name: 'Mouse', price: 500 }
];

app.get('/api/products', (req, res) => res.json(products));

app.get('/api/products/:id', (req, res) => {
  const product = products.find((p) => p.id === Number(req.params.id));
  return product ? res.json(product) : res.status(404).json({ message: 'Not found' });
});

app.post('/api/products', (req, res) => {
  const { name, price } = req.body;
  if (!name || price == null || Number(price) < 0) {
    return res.status(400).json({ message: 'Valid name and price are required' });
  }
  const product = { id: Date.now(), name, price: Number(price) };
  products.push(product);
  res.status(201).json(product);
});

app.put('/api/products/:id', (req, res) => {
  const product = products.find((p) => p.id === Number(req.params.id));
  if (!product) return res.status(404).json({ message: 'Not found' });
  Object.assign(product, req.body, { id: product.id });
  res.json(product);
});

app.delete('/api/products/:id', (req, res) => {
  const oldLength = products.length;
  products = products.filter((p) => p.id !== Number(req.params.id));
  if (products.length === oldLength) return res.status(404).json({ message: 'Not found' });
  res.status(204).end();
});

app.listen(3001, () => console.log('Express API: http://localhost:3001/api/products'));
