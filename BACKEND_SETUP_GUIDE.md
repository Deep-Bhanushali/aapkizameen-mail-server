# AapkiZameen Backend Integration Guide

## Overview

Your AapkiZameen project now has a complete backend system with:
- **Node.js Express Server** - REST API for form submissions
- **Nodemailer Integration** - Email notifications to admin and customers
- **Frontend Form Handler** - JavaScript to connect frontend forms to backend
- **Form Validation** - Client and server-side validation
- **Email Templates** - Professional HTML emails for admins and customers

## Project Structure

```
AapkiZameen/
├── public/                          # Frontend files
│   ├── index.html                  # Main website
│   ├── featured.html               # Featured properties page
│   ├── form-handler.js             # NEW: Form submission handler
│   └── styles/
│       └── styles.css              # (Updated with form validation styles)
│
├── backend/                         # NEW: Backend server
│   ├── server.js                   # Express server and API routes
│   ├── emailService.js             # Nodemailer email sending logic
│   ├── package.json                # Dependencies
│   ├── .env                        # Environment variables (your credentials)
│   ├── .env.example                # Example configuration
│   └── README.md                   # Backend documentation
│
└── README.md                       # Main project README
```

## Quick Start

### 1. Install Backend Dependencies

Open PowerShell in the `backend` folder and run:

```powershell
cd backend
npm install
```

This installs: `express`, `cors`, `dotenv`, `nodemailer`, `body-parser`

### 2. Configure Email Settings

Edit `backend/.env` with your email credentials:

```env
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
EMAIL_FROM=your-email@gmail.com
ADMIN_EMAIL=admin@aapkizameen.com,support@aapkizameen.com
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5000
```

### 3. Start the Backend Server

```powershell
npm run dev
```

Or for production:
```powershell
npm start
```

You should see:
```
🚀 AapkiZameen Backend Server running on http://localhost:5000
📧 Email notifications enabled
Environment: development
```

### 4. Serve Frontend Files

In a new PowerShell window, start a local server for the frontend:

```powershell
# From project root
cd public
python -m http.server 5000
```

Or use any other local server (Node's `http-server`, etc.)

## Email Configuration

### For Gmail Users

1. **Enable 2-Factor Authentication**
   - Go to https://myaccount.google.com/security
   - Enable 2-Step Verification

2. **Generate App Password**
   - Go to https://myaccount.google.com/apppasswords
   - Select "Mail" and "Windows Computer"
   - Google will generate a 16-character password
   - Copy this password to `.env` as `EMAIL_PASSWORD`

3. **Update .env file**
   ```env
   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=587
   EMAIL_USER=your-gmail@gmail.com
   EMAIL_PASSWORD=xxxx xxxx xxxx xxxx  # 16-character app password
   EMAIL_FROM=your-gmail@gmail.com
   ```

### For Other Email Providers

Update the SMTP settings accordingly:
- **Outlook**: smtp-mail.outlook.com, port 587
- **Yahoo**: smtp.mail.yahoo.com, port 587
- **Custom Domain**: contact your email provider for SMTP details

## How It Works

### Form Submission Flow

1. **User fills form** on `index.html` → Contact section
2. **Form validation** (client-side) checks required fields
3. **Submit button** sends data to `http://localhost:5000/api/contact`
4. **Backend server** validates form data again (server-side)
5. **Nodemailer** sends two emails:
   - **Admin notification** with full contact details
   - **Customer confirmation** (if email provided)
6. **Success message** displays to user on the website

### API Endpoint: POST /api/contact

**Request:**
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

**Success Response (200):**
```json
{
  "success": true,
  "message": "Your consultation request has been submitted successfully. Our team will contact you shortly!",
  "data": { ... }
}
```

**Error Response (400/500):**
```json
{
  "success": false,
  "message": "Error description"
}
```

## Features

### Form Validation

**Client-side (JavaScript - `form-handler.js`):**
- Full name must be at least 2 characters
- Phone must be exactly 10 digits
- Email format validation (if provided)
- City/State required
- Location required
- Buying Intent required
- Consent checkbox required
- Real-time validation on blur/change

**Server-side (Node.js - `server.js`):**
- Validates all required fields
- Email format validation
- Phone number format validation
- Returns 400 Bad Request if validation fails

### Email Features

**Admin Email:**
- Professional HTML template
- All contact details formatted clearly
- Includes submission timestamp
- Sections for: Personal Info, Location, Property Details, Message

**Customer Email:**
- Confirmation of submission
- Request summary
- Expectation about callback
- Professional branding

### Error Handling

- Clear error messages for validation failures
- Network error handling
- Server error messages (detailed in dev mode)
- Disabled submit button during submission
- Visual error feedback on form fields

## Frontend Integration Details

### JavaScript Form Handler (`form-handler.js`)

The `form-handler.js` file automatically:
- Attaches to `#contactForm` form
- Validates all inputs in real-time
- Submits data to backend API
- Shows success/error messages
- Resets form on success
- Provides user feedback with loading states

### CSS Styling (`styles.css`)

New styles added for:
- `.input-error` - Red border and background for invalid fields
- `.form-error` - Error message text styling
- `.success-message` - Green success notification box
- Focus states and animations

## Testing the Setup

### 1. Test Backend Health Check
```
GET http://localhost:5000/api/health
```

### 2. Test Form Submission
```bash
curl -X POST http://localhost:5000/api/contact \
  -H "Content-Type: application/json" \
  -d '{
    "fullName": "Test User",
    "phone": "9876543210",
    "email": "test@example.com",
    "city": "Mumbai",
    "location": "Mumbai",
    "intent": "buy",
    "budget": "20to100",
    "message": "Test message",
    "consent": true
  }'
```

### 3. Test via Website
- Open `http://localhost:5000` (or your frontend server)
- Fill out the contact form
- Click "Request Consultation"
- Check your email for admin notification and customer confirmation

## Troubleshooting

### Server won't start
```
Error: Port 5000 already in use
```
**Solution:** Change `PORT` in `.env` to available port (e.g., 5001)

### Emails not sending
**Check:**
1. `.env` file has correct email credentials
2. Gmail: App password set correctly (not your regular password)
3. Gmail: 2-Factor Authentication enabled
4. Server logs show: ✅ Email transporter configured successfully

**Solution:** Check server console output for specific error messages

### CORS errors in browser console
**Error:** `No 'Access-Control-Allow-Origin' header`

**Solution:** 
- Ensure `CLIENT_URL` in `.env` matches your frontend origin
- Default: `http://localhost:5000`

### Form not submitting
1. Check browser console for JavaScript errors
2. Verify backend server is running
3. Check network tab for API response
4. Ensure all required fields are filled

## Security Considerations

### For Development
✅ Current setup is suitable for development/testing

### For Production
Before deploying to production:
- ❌ Never commit `.env` file to git
- ✅ Use environment variables on server
- ✅ Add rate limiting to prevent spam
- ✅ Use HTTPS only
- ✅ Add CSRF protection
- ✅ Implement email verification
- ✅ Add reCAPTCHA for forms
- ✅ Keep dependencies updated: `npm audit`

## Database Integration (Optional)

To save form submissions to a database:

### For MongoDB:
```javascript
// Install: npm install mongoose
import mongoose from 'mongoose';

const contactSchema = new mongoose.Schema({
  fullName: String,
  phone: String,
  email: String,
  city: String,
  location: String,
  intent: String,
  budget: String,
  message: String,
  submittedAt: { type: Date, default: Date.now }
});

const Contact = mongoose.model('Contact', contactSchema);
```

### For PostgreSQL:
```javascript
// Install: npm install pg
const { Pool } = require('pg');
const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});
// Use pool.query() for database operations
```

## Environment Variables Reference

| Variable | Example | Description |
|----------|---------|-------------|
| `EMAIL_HOST` | smtp.gmail.com | SMTP server address |
| `EMAIL_PORT` | 587 | SMTP port (465 for SSL, 587 for TLS) |
| `EMAIL_USER` | your@gmail.com | Email account for sending |
| `EMAIL_PASSWORD` | xxxx xxxx xxxx xxxx | App-specific password |
| `EMAIL_FROM` | your@gmail.com | From address in emails |
| `ADMIN_EMAIL` | admin@aapkizameen.com | Recipients for notifications |
| `PORT` | 5000 | Server port |
| `NODE_ENV` | development | Environment (development/production) |
| `CLIENT_URL` | http://localhost:5000 | Frontend origin for CORS |

## Next Steps

1. ✅ Backend server created
2. ✅ Email service configured
3. ✅ Frontend form handler added
4. ✅ Form validation added
5. 📝 **To-Do:** Configure your email credentials
6. 📝 **To-Do:** Start backend and frontend servers
7. 📝 **To-Do:** Test form submission
8. 📝 **Optional:** Add database integration
9. 📝 **Optional:** Deploy to production

## Support & Debugging

### Enable Debug Logging
In `.env`, set:
```env
NODE_ENV=development
```

This will:
- Show detailed error messages
- Log email sending details
- Display SMTP debug info

### View Server Logs
Check PowerShell terminal for:
```
✅ Email transporter configured successfully
✅ Admin notification sent successfully
✅ Customer confirmation sent successfully
```

## Files Modified/Created

**Created:**
- `backend/server.js` - Express server
- `backend/emailService.js` - Email logic
- `backend/package.json` - Dependencies
- `backend/.env` - Configuration
- `backend/.env.example` - Example config
- `backend/README.md` - Backend docs
- `public/form-handler.js` - Frontend form handler

**Modified:**
- `public/index.html` - Added script reference
- `public/styles/styles.css` - Added form validation styles

## Getting Help

If you encounter issues:
1. Check the server logs (PowerShell terminal)
2. Open browser Developer Tools (F12) → Console
3. Check network tab for API responses
4. Review `.env` configuration
5. Ensure ports are available and not blocked

---

**Status: ✅ Backend setup complete and ready to use!**

Your AapkiZameen project now has full email functionality integrated!
