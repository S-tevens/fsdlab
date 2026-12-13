const http = require('http');
const products = [
  { id: 1, name: 'Laptop', price: 50000 },
  { id: 2, name: 'Mouse', price: 500 }
];

const server = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'application/json');
  if (req.method === 'GET' && req.url === '/api/products') {
    res.writeHead(200);
    return res.end(JSON.stringify(products));
  }
  res.writeHead(404);
  res.end(JSON.stringify({ message: 'Not found' }));
});

server.listen(3000, () => {
  console.log('HTTP server: http://localhost:3000/api/products');
});
