// file: backend/seed.js
require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');
const User = require('./models/User');
const bcrypt = require('bcryptjs');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/ecommerce';

const products = [
  { name: 'Basic T-shirt', price: 499, description: 'Comfortable cotton t-shirt', image: 'https://i.pinimg.com/564x/c1/1d/16/c11d164de692594acf53c9a855093139.jpg' },
  { name: 'Running Shoes', price: 2499, description: 'Lightweight running shoes', image: 'https://www.skechers.in/on/demandware.static/-/Sites-skechers_india/default/dw6c0f5cc8/images/large/196311233128-1.jpg' },
  { name: 'Wireless Headphones', price: 1999, description: 'Bluetooth over-ear headphones', image: 'https://avstore.in/cdn/shop/files/1.AVStore-Sonos-Ace-Front-Angled-View-Hero-Black.jpg?v=1725620870&width=2048' },
  { name: 'Backpack', price: 899, description: 'Durable travel backpack', image: 'https://www.fgear.in/cdn/shop/files/2_322fd093-3896-4995-a574-271b124f4817.jpg?v=1735195693&width=1946' }
];

async function seed() {
  try {
    await mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });
    console.log('Connected to DB, seeding...');

    await Product.deleteMany({});
    await User.deleteMany({});

    await Product.insertMany(products);
    const pw = await bcrypt.hash('password123', 10);
    const user = await User.create({ username: 'Test User', email: 'test@example.com', password: pw });

    console.log('Seeding finished. Test user: test@example.com / password123');
    mongoose.connection.close();
  } catch (err) {
    console.error(err);
    mongoose.connection.close();
  }
}

seed();