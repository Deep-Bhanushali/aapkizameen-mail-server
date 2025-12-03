# AapkiZameen Backend Server

Backend server for AapkiZameen website with email notification functionality using Nodemailer.

## Features

- Express.js REST API server
- Contact form submission handling
- Email notifications to admin using Nodemailer
- Automatic customer confirmation emails
- Form validation
- CORS enabled for frontend integration
- Environment variable configuration

## Installation

1. Navigate to the backend folder:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file with your email configuration:
```bash
# Copy from .env.example and update with your credentials
cp .env.example .env
```

## Environment Configuration

Update the `.env` file with your email settings:

```env
# Email Configuration
EMAIL_HOST=smtp.gmail.com          # SMTP server
EMAIL_PORT=587                      # SMTP port
EMAIL_USER=your-email@gmail.com    # Your email
EMAIL_PASSWORD=your-app-password   # Email password or app-specific password

# Email addresses
EMAIL_FROM=your-email@gmail.com
ADMIN_EMAIL=admin@aapkizameen.com,support@aapkizameen.com

# Server Configuration
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5000
```

## Using Gmail SMTP

For Gmail accounts, follow these steps:

1. Enable 2-Factor Authentication on your Google Account
2. Generate an App Password:
   - Go to https://myaccount.google.com/apppasswords
   - Select "Mail" and "Windows Computer"
   - Copy the generated 16-character password
3. Use this password in `EMAIL_PASSWORD` in your `.env` file

## Running the Server

### Development Mode (with auto-reload):
```bash
npm run dev
```

### Production Mode:
```bash
npm start
```

The server will start on `http://localhost:5000`

## API Endpoints

### Health Check
- **GET** `/api/health`
- Returns server status

### Contact Form Submission
- **POST** `/api/contact`
- Request body:
```json
{
  "fullName": "John Doe",
  "phone": "9876543210",
  "email": "john@example.com",
  "city": "Mumbai, Maharashtra",
  "location": "Mumbai",
  "intent": "buy",
  "budget": "20to100",
  "message": "Looking for agricultural land",
  "consent": true
}
```

- Response on success:
```json
{
  "success": true,
  "message": "Your consultation request has been submitted successfully. Our team will contact you shortly!",
  "data": { ... }
}
```

- Response on error:
```json
{
  "success": false,
  "message": "Error description"
}
```

## Frontend Integration

Update your HTML form to submit to the backend:

### JavaScript Example
```javascript
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const formData = {
    fullName: document.getElementById('fullName').value,
    phone: document.getElementById('phone').value,
    email: document.getElementById('email').value,
    city: document.getElementById('city').value,
    location: document.getElementById('location').value,
    intent: document.getElementById('intent').value,
    budget: document.getElementById('budget').value,
    message: document.getElementById('message').value,
    consent: document.getElementById('consent').checked
  };

  try {
    const response = await fetch('http://localhost:5000/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(formData)
    });

    const result = await response.json();
    
    if (result.success) {
      console.log('Success:', result.message);
      contactForm.reset();
      // Show success message to user
    } else {
      console.error('Error:', result.message);
    }
  } catch (error) {
    console.error('Request error:', error);
  }
});
```

## Project Structure

```
backend/
├── server.js              # Main Express server
├── emailService.js        # Email handling with Nodemailer
├── package.json          # Dependencies
├── .env                  # Environment variables (gitignored)
├── .env.example          # Example environment file
└── README.md            # This file
```

## Error Handling

The API returns appropriate HTTP status codes:
- `200` - Successful request
- `400` - Bad request (validation error)
- `404` - Endpoint not found
- `500` - Server error

## Security Considerations

- Never commit `.env` file to version control
- Use environment variables for sensitive data
- Validate and sanitize all input
- Use HTTPS in production
- Implement rate limiting for production
- Keep dependencies updated

## Troubleshooting

### Email not sending?
1. Check credentials in `.env` file
2. Enable "Less secure app access" (Gmail)
3. Verify SMTP settings match your email provider
4. Check server logs for detailed error messages

### CORS errors?
- Update `CLIENT_URL` in `.env` to match your frontend origin
- Ensure frontend is making requests to the correct endpoint

### Port already in use?
- Change `PORT` in `.env` to an available port

## Dependencies

- **express** - Web framework
- **cors** - Cross-origin resource sharing
- **dotenv** - Environment variable management
- **nodemailer** - Email sending
- **body-parser** - Request body parsing

## License

ISC

## Support

For issues or questions, please contact the AapkiZameen team.
