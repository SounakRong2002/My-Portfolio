# Sounak Rong - Portfolio Website

A professional portfolio website built with HTML, CSS, and JavaScript featuring a dark theme and contact form with Node.js backend and Firebase database.

## Features

- **Dark Theme**: Modern dark color scheme for better visual appeal
- **Light Navbar**: Contrasting light navbar for better navigation
- **Responsive Design**: Works on all devices
- **Smooth Navigation**: Internal navigation with smooth scrolling
- **Hover Effects**: Interactive navbar with hover animations
- **Professional Layout**: Clean, modern design
- **Hero Section**: Eye-catching introduction with profile photo
- **Contact Form**: Interactive contact form with backend integration
- **Backend API**: Node.js server with Firebase database integration

## Sections

1. **Home**: Hero section with introduction and photo
2. **About**: Personal information and skills
3. **Projects**: Showcase of work/projects (currently featuring Expense Tracker)
4. **Contact Form**: Interactive contact form for user engagement

## Projects

- **Sounak's Expense Tracker**: A comprehensive expense tracking application available at [https://sounakexpensetracker.netlify.app/index.html](https://sounakexpensetracker.netlify.app/index.html)

## Backend Setup

### Prerequisites

- **Node.js** (v14 or higher) - Download from [https://nodejs.org/](https://nodejs.org/)
- **Firebase project** with Firestore database
- **Firebase service account key**

### Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

### Firebase Setup (Optional)

The application works without Firebase - messages are saved to `messages.json` locally. Firebase is only needed for cloud storage.

- Create a Firebase project at [https://console.firebase.google.com/](https://console.firebase.google.com/)
- Enable Firestore database
- Generate a service account key and replace `firebase-service-account.json`
- Update `.env` with your Firebase project details

4. **Start the Server**
   ```bash
   # Development mode
   npm run dev

   # Production mode
   npm start
   ```

5. **Access the Application**
   - **Correct way**: Open `http://localhost:3000` in your web browser (served by the backend)
   - **Incorrect way**: Do not open `index.html` directly as a file - this won't work for the contact form
   - Backend API: `http://localhost:3000`
   - Health Check: `http://localhost:3000/api/health`

### Testing the Contact Form

1. Start the server: `npm start`
2. Open `http://localhost:3000` in your browser
3. Navigate to the "Contact" section
4. Fill out the form and submit
5. Check `messages.json` to see the saved messages
6. Use `npm run view-messages` to view messages in terminal
7. Use `http://localhost:3000/api/messages` to view all messages via API

### Troubleshooting

- **Contact form not working**: Make sure you're accessing `http://localhost:3000`, not opening `index.html` directly
- **Firebase errors**: The app works without Firebase - messages are saved to `messages.json`
- **Port issues**: Kill existing processes on port 3000 with `pkill -f "node server.js"`

### API Endpoints

- `POST /api/contact` - Submit contact form (saves to both Firebase and messages.json)
- `GET /api/health` - Server health check
- `GET /api/messages` - Retrieve all messages from JSON file
- `PUT /api/messages/:id/read` - Mark a specific message as read

### Database Structure

Contact messages are stored in two places:

#### Firebase Firestore (`contacts` collection):
```json
{
  "name": "User Name",
  "email": "user@example.com",
  "subject": "Message Subject",
  "message": "Message content",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "read": false,
  "ip": "user-ip-address"
}
```

#### Local JSON File (`messages.json`):
```json
{
  "messages": [
    {
      "id": "1703123456789",
      "name": "User Name",
      "email": "user@example.com",
      "subject": "Message Subject",
      "message": "Message content",
      "timestamp": "2024-01-01T00:00:00.000Z",
      "read": false,
      "ip": "user-ip-address"
    }
  ]
}
```

## Security Notes

- **messages.json**: Contains user contact data. Consider adding this file to `.gitignore` in production or implement proper access controls for the `/api/messages` endpoint.
- **firebase-service-account.json**: Contains sensitive Firebase credentials. Never commit this file to version control.
- **Rate Limiting**: The contact form is rate-limited to 5 submissions per 15 minutes per IP address.

## File Structure

```
portfolio/
├── index.html                    # Main website
├── styles.css                    # Styling (dark theme + light navbar)
├── script.js                     # Frontend JavaScript
├── server.js                     # Node.js backend server
├── package.json                  # Node.js dependencies
├── messages.json                 # Local storage for contact messages
├── firebase-service-account.json # Firebase credentials (template)
├── .env                          # Environment variables
├── .gitignore                    # Git ignore rules
├── README.md                     # Comprehensive documentation
└── profile-photo.svg             # Profile photo placeholder
```

## Technologies Used

### Frontend
- HTML5
- CSS3 (with Flexbox and Grid)
- JavaScript (ES6+)
- Font Awesome (for icons)

### Backend
- Node.js
- Express.js
- Firebase Admin SDK
- Firestore Database
- CORS, Helmet, Rate Limiting

## Customization

- **Profile Photo**: Replace `profile-photo.svg` with your actual photo
- **Content**: Edit the HTML in `index.html` to update text and information
- **Styling**: Modify `styles.css` to change colors, fonts, and layout
- **Contact Details**: Update contact information in the contact form section
- **Firebase Config**: Update Firebase credentials for your project

## Deployment

### Frontend
The static files (`index.html`, `styles.css`, `script.js`, `profile-photo.svg`) can be deployed to any static hosting service like:
- Netlify
- Vercel
- GitHub Pages

### Backend
Deploy the Node.js server to:
- Heroku
- DigitalOcean App Platform
- AWS EC2
- Google Cloud Run

## License

This project is open source and available under the [MIT License](LICENSE).

## Customization

- **Profile Photo**: Replace `profile-photo.svg` with your actual photo
- **Content**: Edit the HTML in `index.html` to update text and information
- **Styling**: Modify `styles.css` to change colors, fonts, and layout
- **Projects**: Update the projects section with your actual work

## Technologies Used

- HTML5
- CSS3 (with Flexbox and Grid)
- JavaScript (ES6+)

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## License

This project is open source and available under the [MIT License](LICENSE).