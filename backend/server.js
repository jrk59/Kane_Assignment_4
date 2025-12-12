const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

const products = [
  {
    id: 1,
    name: 'Headphones',
    price: 79.99,
    description: 'High-quality wireless headphones with noise cancellation',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400'
  },
  {
    id: 2,
    name: 'Smart Watch',
    price: 199.99,
    description: 'Fitness tracker with heart rate monitor and GPS',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400'
  },
  {
    id: 3,
    name: 'Computer Mouse',
    price: 19.99,
    description: 'Ergonomic mouse for easy use and high precision scrolling',
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400'
  },
  {
    id: 4,
    name: 'Keyboard',
    price: 34.99,
    description: 'Ergonomic keyboard with tactile keys',
    image: 'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=400'
  }
];

let selectedProduct = null;


app.get('/api/products', (req, res) => {
  res.json(products);
});


app.post('/api/select-product', (req, res) => {
  const product = req.body;
  selectedProduct = product;
  res.json({ message: 'Product selected successfully', product: selectedProduct });
});


app.get('/api/selected-product', (req, res) => {
  if (selectedProduct) {
    res.json(selectedProduct);
  }
});


app.post('/api/submit-order', (req, res) => {
  const orderData = req.body;
  console.log('Order:', orderData);
  res.json({ message: 'Your item will be delivered soon.' });
});


app.listen(PORT, () => {
  console.log(`http://localhost:${PORT}`);
});