import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import bodyParser from 'body-parser';
import { sendContactEmail } from './emailService.js';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
const allowedOrigins = [
  'http://localhost:5000',
  'http://127.0.0.1:5500',
  'http://localhost:5500',
  process.env.CLIENT_URL
].filter(Boolean);

app.use(cors({
  origin: function (origin, callback) {
    // Allow requests with no origin (like mobile apps or curl requests)
    if (!origin) return callback(null, true);

    if (allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  methods: ['GET', 'POST', 'OPTIONS'],
  credentials: true
}));

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Note: Static files are served from Hostinger domain
// Backend runs on Vercel separately
// Frontend URL is configured in CLIENT_URL environment variable

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'Server is running', timestamp: new Date().toISOString() });
});

// Contact Form Submission Endpoint
app.post('/api/contact', async (req, res) => {
  try {
    const { fullName, phone, email, city, location, intent, budget, message, consent } = req.body;

    // Validation
    if (!fullName || !phone || !city || !location || !intent || !consent) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields'
      });
    }

    // Validate email format if provided
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid email format'
      });
    }

    // Validate phone format
    if (!/^\d{10}$/.test(phone.replace(/\D/g, ''))) {
      return res.status(400).json({
        success: false,
        message: 'Invalid phone number format'
      });
    }

    // Prepare email data
    const contactData = {
      fullName,
      phone,
      email: email || 'Not provided',
      city,
      location,
      intent,
      budget: budget || 'Not specified',
      message: message || 'No additional message',
      consent,
      submittedAt: new Date().toISOString()
    };

    // Send email to admin
    await sendContactEmail(contactData);

    res.status(200).json({
      success: true,
      message: 'Your consultation request has been submitted successfully. Our team will contact you shortly!',
      data: contactData
    });

  } catch (error) {
    console.error('Error processing contact form:', error);
    res.status(500).json({
      success: false,
      message: 'An error occurred while processing your request. Please try again later.',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// 404 Handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Endpoint not found'
  });
});

// Error Handler
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({
    success: false,
    message: 'Internal server error',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`\n🚀 AapkiZameen Backend Server running on http://localhost:${PORT}`);
  console.log(`📧 Email notifications enabled`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}\n`);
});
