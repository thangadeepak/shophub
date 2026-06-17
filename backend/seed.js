import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';
import Product from './models/Product.js';
import Order from './models/Order.js';
import connectDB from './config/db.js';

dotenv.config();

connectDB();

const seedData = async () => {
  try {
    // Clean database
    await Order.deleteMany();
    await Product.deleteMany();
    await User.deleteMany();

    console.log('Database cleaned.');

    // Create Admin and Regular User
    const users = await User.create([
      {
        name: 'Admin User',
        email: 'admin@shophub.com',
        password: 'adminpassword', // Will be hashed by mongoose pre-save
        isAdmin: true,
        isVerified: true,
      },
      {
        name: 'Vendor User',
        email: 'vendor@shophub.com',
        password: 'vendorpassword', // Will be hashed by mongoose pre-save
        isVendor: true,
        isVerified: true,
      },
      {
        name: 'John Doe',
        email: 'john@example.com',
        password: 'userpassword', // Will be hashed by mongoose pre-save
        isAdmin: false,
        isVerified: true,
      },
    ]);

    const adminUser = users[0]._id;

    // Create Products
    const products = [
      {
        name: 'Acoustic Wireless Headphones',
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60',
        description: 'Immersive sound with active noise cancelling, 40-hour battery life, and comfortable memory foam ear cups.',
        category: 'Electronics',
        price: 199.99,
        countInStock: 15,
        user: adminUser,
      },
      {
        name: 'Minimalist Smart Watch',
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&auto=format&fit=crop&q=60',
        description: 'Track your steps, heart rate, sleep quality and receive notifications instantly with 7-day battery life.',
        category: 'Electronics',
        price: 129.99,
        countInStock: 25,
        user: adminUser,
      },
      {
        name: 'Precision Drip Coffee Maker',
        image: 'https://images.unsplash.com/photo-1517256064527-09c53b2d0bc6?w=500&auto=format&fit=crop&q=60',
        description: 'Brew gold-standard coffee at home with precise temperature control and automatic pre-infusion.',
        category: 'Home & Kitchen',
        price: 89.99,
        countInStock: 8,
        user: adminUser,
      },
      {
        name: 'Water-Resistant Commuter Backpack',
        image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&auto=format&fit=crop&q=60',
        description: 'Features a padded 15.6 inch laptop sleeve, secret anti-theft pocket, and durable weather-proof zippers.',
        category: 'Fashion',
        price: 49.99,
        countInStock: 20,
        user: adminUser,
      },
      {
        name: 'Tactile Mechanical Keyboard',
        image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&auto=format&fit=crop&q=60',
        description: 'Tenkeyless layout with hot-swappable brown switches, aluminum body, and gorgeous customizable RGB lighting.',
        category: 'Electronics',
        price: 109.99,
        countInStock: 12,
        user: adminUser,
      },
      {
        name: 'Ergonomic Mesh Office Chair',
        image: 'https://images.unsplash.com/photo-1505797149-43b0069ec26b?w=500&auto=format&fit=crop&q=60',
        description: 'Stay cool and aligned all day with fully adjustable lumbar support, 3D armrests, and premium mesh fabric.',
        category: 'Home & Kitchen',
        price: 249.99,
        countInStock: 5,
        user: adminUser,
      },
    ];

    await Product.insertMany(products);
    console.log('Seed data inserted successfully!');
    process.exit();
  } catch (error) {
    console.error(`Error with seeding data: ${error.message}`);
    process.exit(1);
  }
};

seedData();
