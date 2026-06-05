import dotenv from 'dotenv';

dotenv.config();

import fs from 'fs';
import path from 'path';
import express from 'express';
import cors from 'cors';
import connectDB from './config/db.js';
import userRoutes from './routes/userRoutes.js';
import productRoutes from './routes/productRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import uploadRoutes from './routes/uploadRoutes.js';
import { sendOrderConfirmationEmail } from './utils/sendEmail.js';

// Load environmental variables
console.log('📧 Email config loaded => USER:', process.env.EMAIL_USER, '| PASS present:', !!process.env.EMAIL_PASS);

console.log("EMAIL_USER:", process.env.EMAIL_USER);
console.log("EMAIL_PASS:", process.env.EMAIL_PASS ? "Loaded" : "Not Loaded");
// Connect to MongoDB
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Create uploads directory if it does not exist
const __dirname = path.resolve();
const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Serve uploaded images static folder
app.use('/uploads', express.static(path.join(__dirname, '/uploads')));

// Routes
app.use('/api/users', userRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/upload', uploadRoutes);

// ------------------- TEST EMAIL ENDPOINT -------------------
app.get('/api/test-email', async (req, res) => {
  try {
    // Fake order data to test the email
    const fakeOrder = {
      _id: 'TEST123',
      orderItems: [
        { name: 'Demo Product', qty: 2, price: 19.99, image: 'https://via.placeholder.com/50' },
      ],
      shippingAddress: { address: '123 Demo St', city: 'Demo City', postalCode: '00000', country: 'DemoLand' },
      paymentMethod: 'TestPay',
      totalPrice: 39.98,
      createdAt: new Date(),
    };
    const fakeUser = { name: 'Demo User', email: process.env.EMAIL_USER };
    await sendOrderConfirmationEmail(fakeOrder, fakeUser);
    res.send('✅ Test email sent – check your inbox');
  } catch (err) {
    console.error('❌ Test email error:', err);
    res.status(500).send('❌ Test email failed');
  }
});
// ----------------------------------------------------------------

// Simple root check
app.get('/', (req, res) => {
  res.send('ShopHub API is running...');
});

// Custom Error Handling Middlewares
app.use((req, res, next) => {
  const error = new Error(`Not Found - ${req.originalUrl}`);
  res.status(404);
  next(error);
});

app.use((err, req, res, next) => {
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(statusCode).json({
    message: err.message,
    stack: process.env.NODE_ENV === 'production' ? null : err.stack,
  });
});

const PORT = process.env.PORT || 5000;

app.listen(
  PORT,
  console.log(`Server running in development mode on port ${PORT}`)
);
