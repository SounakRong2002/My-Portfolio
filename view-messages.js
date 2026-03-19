const fs = require('fs').promises;
const path = require('path');

// Script to view messages from messages.json
async function viewMessages() {
  const MESSAGES_FILE = path.join(__dirname, 'messages.json');

  try {
    const data = await fs.readFile(MESSAGES_FILE, 'utf8');
    const messagesData = JSON.parse(data);

    console.log(`📨 Total Messages: ${messagesData.messages.length}\n`);

    if (messagesData.messages.length === 0) {
      console.log('No messages found. Try submitting the contact form first!');
      return;
    }

    messagesData.messages.forEach((msg, index) => {
      console.log(`--- Message ${index + 1} ---`);
      console.log(`ID: ${msg.id}`);
      console.log(`Name: ${msg.name}`);
      console.log(`Email: ${msg.email}`);
      console.log(`Subject: ${msg.subject}`);
      console.log(`Message: ${msg.message}`);
      console.log(`Timestamp: ${msg.timestamp}`);
      console.log(`Read: ${msg.read ? 'Yes' : 'No'}`);
      console.log(`IP: ${msg.ip}`);
      console.log('');
    });

  } catch (error) {
    console.error('Error reading messages:', error.message);
  }
}

// Run if called directly
if (require.main === module) {
  viewMessages();
}

module.exports = { viewMessages };