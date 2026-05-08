const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Product = require('./models/Product');
const connectDB = require('./config/db');

dotenv.config();

connectDB();

const importData = async () => {
  try {
    await User.deleteMany();
    await Product.deleteMany();

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('password123', salt);

    const adminUser = await User.create({
      name: 'Admin User',
      email: 'admin@shopnest.com',
      password: hashedPassword,
      role: 'admin'
    });

    const products = [
      {
        name: 'Wireless Noise-Cancelling Headphones',
        description: 'Immersive sound experience with advanced active noise cancellation.',
        price: 299.99,
        category: 'Electronics',
        stock: 15,
        imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e',
        ratings: 4.8,
        numReviews: 24
      },
      {
        name: 'Minimalist Modern Chair',
        description: 'A stylish and comfortable addition to any contemporary living room.',
        price: 450.00,
        category: 'Furniture',
        stock: 30,
        imageUrl: 'https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1',
        ratings: 4.2,
        numReviews: 12
      },
      {
        name: 'Professional DSLR Camera',
        description: 'Capture stunning moments with high-resolution clarity and speed.',
        price: 1199.99,
        category: 'Electronics',
        stock: 8,
        imageUrl: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32',
        ratings: 4.9,
        numReviews: 50
      },
      {
        name: 'Classic White Sneakers',
        description: 'Versatile and comfortable, a staple for any casual outfit.',
        price: 850.00,
        category: 'Clothing',
        stock: 50,
        imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff',
        ratings: 4.5,
        numReviews: 89
      },


      {
        name: 'Smartwatch',
        description: 'Track your fitness and stay connected with this sleek smartwatch.',
        price: 1999.99,
        category: 'Electronics',
        stock: 20,
        imageUrl: 'https://images.unsplash.com/photo-1660844817855-3ecc7ef21f12',
        ratings: 4.6,
        numReviews: 34
      },
      {
        name: 'Gaming Mouse RGB',
        description: 'High precision gaming mouse with customizable RGB lighting.',
        price: 4999.99,
        category: 'Electronics',
        stock: 40,
        imageUrl: 'https://images.unsplash.com/photo-1629429408209-1f912961dbd8?',
        ratings: 4.4,
        numReviews: 18
      },
      {
        name: 'Denim Jacket',
        description: 'Stylish blue denim jacket perfect for all seasons.',
        price: 1200.00,
        category: 'Clothing',
        stock: 25,
        imageUrl: 'https://images.unsplash.com/photo-1520975916090-3105956dac38',
        ratings: 4.3,
        numReviews: 27
      },
      {
        name: 'Bluetooth Speaker',
        description: 'Portable speaker with deep bass and long battery life.',
        price: 899.99,
        category: 'Electronics',
        stock: 35,
        imageUrl: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1',
        ratings: 4.5,
        numReviews: 41
      },
      {
        name: 'Office Laptop Backpack',
        description: 'Durable and spacious backpack suitable for work and travel.',
        price: 599.99,
        category: 'Accessories',
        stock: 60,
        imageUrl: 'https://images.unsplash.com/photo-1688646537055-0c8961674b35',
        ratings: 4.2,
        numReviews: 22
      },
      {
        name: 'LED Desk Lamp',
        description: 'Modern desk lamp with adjustable brightness and USB charging.',
        price: 399.99,
        category: 'Home',
        stock: 45,
        imageUrl: 'https://images.unsplash.com/photo-1571406487954-dc11b0c0767d',
        ratings: 4.1,
        numReviews: 15
      },
      {
        name: 'Fitness Yoga Mat',
        description: 'Non-slip yoga mat ideal for workouts and meditation.',
        price: 299.00,
        category: 'Fitness',
        stock: 70,
        imageUrl: 'https://images.unsplash.com/photo-1592432678016-e910b452f9a2',
        ratings: 4.3,
        numReviews: 30
      },
      {
        name: 'Portable Power Bank',
        description: 'Fast charging power bank with high capacity.',
        price: 399.00,
        category: 'Electronics',
        stock: 50,
        imageUrl: 'https://images.unsplash.com/photo-1614399113305-a127bb2ca893?',
        ratings: 4.4,
        numReviews: 20
      }
    ];

    await Product.insertMany(products);

    console.log('✅ Data Imported Successfully!');
    process.exit();
  } catch (error) {
    console.error(`❌ Error with data import: ${error.message}`);
    process.exit(1);
  }
};

importData();