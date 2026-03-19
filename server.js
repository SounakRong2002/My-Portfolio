const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const admin = require('firebase-admin');
const fs = require('fs').promises;
const path = require('path');
require('dotenv').config();

// Initialize Firebase Admin SDK (with error handling)
let db = null;
try {
  const serviceAccount = require('./firebase-service-account.json');
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
    databaseURL: process.env.FIREBASE_DATABASE_URL
  });
  db = admin.firestore();
  console.log('Firebase initialized successfully');
} catch (error) {
  console.warn('Firebase initialization failed:', error.message);
  console.warn('Server will continue without Firebase - messages will only be saved to JSON file');
}

// Path to messages.json file
const MESSAGES_FILE = path.join(__dirname, 'messages.json');

// Helper functions for JSON file operations
async function readMessages() {
  try {
    const data = await fs.readFile(MESSAGES_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading messages file:', error);
    return { messages: [] };
  }
}

async function writeMessages(data) {
  try {
    await fs.writeFile(MESSAGES_FILE, JSON.stringify(data, null, 2));
  } catch (error) {
    console.error('Error writing messages file:', error);
    throw error;
  }
}

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(helmet());
app.use(cors({
  origin: [
    'http://localhost:3000',
    'http://localhost:5500',
    'http://127.0.0.1:3000',
    'http://127.0.0.1:5500'
  ],
  credentials: true
}));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: 'Too many requests from this IP, please try again later.'
});

app.use('/api/contact', limiter);
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Serve static files from the root directory
app.use(express.static('.'));

// Contact form endpoint
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, subject, message, timestamp } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required'
      });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid email address'
      });
    }

    const messagesData = await readMessages();
    const newMessage = {
      id: Date.now().toString(),
      name: name.trim(),
      email: email.toLowerCase().trim(),
      subject: subject.trim(),
      message: message.trim(),
      timestamp: timestamp || new Date().toISOString(),
      read: false,
      ip: req.ip
    };

    messagesData.messages.push(newMessage);
    await writeMessages(messagesData);

    if (db) {
      try {
        const contactRef = db.collection('contacts').doc();
        await contactRef.set({
          name: name.trim(),
          email: email.toLowerCase().trim(),
          subject: subject.trim(),
          message: message.trim(),
          timestamp: timestamp || admin.firestore.FieldValue.serverTimestamp(),
          read: false,
          ip: req.ip
        });
      } catch (firebaseError) {
        console.warn('Firebase save failed:', firebaseError.message);
      }
    }

    return res.status(200).json({
      success: true,
      message: 'Message sent successfully!'
    });
  } catch (error) {
    console.error('Error saving contact message:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error. Please try again later.'
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// Get messages endpoint (for admin purposes)
app.get('/api/messages', async (req, res) => {
  try {
    const messagesData = await readMessages();
    res.json({
      success: true,
      count: messagesData.messages.length,
      messages: messagesData.messages
    });
  } catch (error) {
    console.error('Error retrieving messages:', error);
    res.status(500).json({
      success: false,
      message: 'Error retrieving messages'
    });
  }
});

// Mark message as read endpoint
app.put('/api/messages/:id/read', async (req, res) => {
  try {
    const messageId = req.params.id;
    const messagesData = await readMessages();

    const messageIndex = messagesData.messages.findIndex((msg) => msg.id === messageId);
    if (messageIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Message not found'
      });
    }

    messagesData.messages[messageIndex].read = true;
    await writeMessages(messagesData);

    return res.json({
      success: true,
      message: 'Message marked as read'
    });
  } catch (error) {
    console.error('Error updating message:', error);
    return res.status(500).json({
      success: false,
      message: 'Error updating message'
    });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Something went wrong!'
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Endpoint not found'
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/api/health`);
});
