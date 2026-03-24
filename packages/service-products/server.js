const express = require('express');
const cors = require('cors');

const mockProducts = require('./__mocks__/products.json');

const app = express();
app.use(cors());

app.get('/products', (_, res) => {
  return res.json(mockProducts);
});

app.get('/product/:code', (req, res) => {
  const { code } = req.params;

  if (!code) {
    return res.status(400).json({ message: 'Code required' });
  }

  const product = mockProducts.results.find(p => p.code === code);

  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }

  return res.json(product);
});

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.listen({ port: 4010 }, () =>
  console.log(`🚀 Service Products at http://localhost:4010`)
);