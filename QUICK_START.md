# AapkiZameen - Backend Quick Setup

## ⚡ 3-Minute Quick Start

### Step 1: Install Dependencies
```powershell
cd backend
npm install
```

### Step 2: Configure Email
Edit `backend/.env`:
```env
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-16-char-app-password
ADMIN_EMAIL=admin@aapkizameen.com,support@aapkizameen.com
```

**For Gmail:** Get app password from https://myaccount.google.com/apppasswords

### Step 3: Start Server
```powershell
npm run dev
```

You should see:
```
🚀 AapkiZameen Backend Server running on http://localhost:5000
✅ Email transporter configured successfully
```

### Step 4: Test It
Open another PowerShell terminal:
```powershell
cd public
python -m http.server 5000
```

Then visit `http://localhost:5000` and fill the contact form!

---

## 📧 Email Configuration

### Gmail Setup (Recommended)

1. **Enable 2-Factor Authentication**
   - Go to https://myaccount.google.com/security
   - Click "2-Step Verification"

2. **Get App Password**
   - Go to https://myaccount.google.com/apppasswords
   - Select "Mail" and "Windows Computer"
   - Copy the 16-character password
   - Paste into `.env` as `EMAIL_PASSWORD`

3. **Update .env**
   ```env
   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=587
   EMAIL_USER=your-gmail@gmail.com
   EMAIL_PASSWORD=xxxx xxxx xxxx xxxx
   EMAIL_FROM=your-gmail@gmail.com
   ```

### Other Email Providers

| Provider | SMTP Host | Port |
|----------|-----------|------|
| Gmail | smtp.gmail.com | 587 |
| Outlook | smtp-mail.outlook.com | 587 |
| Yahoo | smtp.mail.yahoo.com | 587 |

---

## 🔍 What You Get

✅ **Form Submission Handler**
- Client-side validation (real-time error messages)
- Server-side validation (security)
- Loading states and feedback

✅ **Automated Email Notifications**
- **Admin Email** - Full contact details + submission info
- **Customer Email** - Confirmation + request summary

✅ **REST API**
- `POST /api/contact` - Submit consultation request
- `GET /api/health` - Server status check

✅ **Error Handling**
- Validation error messages
- Network error handling
- User-friendly feedback

---

## 🚀 Running the Servers

### Terminal 1: Backend Server
```powershell
cd backend
npm run dev
```

### Terminal 2: Frontend Server
```powershell
cd public
python -m http.server 5000
```

Both run on **localhost:5000**

---

## ✅ How to Test

### Option 1: Test via Website
1. Open `http://localhost:5000`
2. Fill the contact form
3. Click "Request Consultation"
4. Check your email inbox

### Option 2: Test via Command Line
```powershell
curl -X POST http://localhost:5000/api/contact `
  -H "Content-Type: application/json" `
  -d '{"fullName":"Test","phone":"9876543210","city":"Mumbai","location":"Mumbai","intent":"buy","consent":true}'
```

### Option 3: Test Server Health
```
http://localhost:5000/api/health
```

---

## 🛠️ Scripts

Available npm scripts in `backend/package.json`:

```bash
npm run dev      # Start with auto-reload (development)
npm start        # Start normally (production)
```

---

## 📁 Project Structure

```
backend/
├── server.js              # Main server & routes
├── emailService.js        # Email sending logic
├── package.json           # Dependencies
├── .env                   # Your credentials (gitignored)
└── README.md              # Full documentation

public/
├── index.html             # Main website
├── form-handler.js        # NEW: Form to backend link
└── styles/styles.css      # Styling (updated)
```

---

## 🐛 Troubleshooting

### "Port 5000 already in use"
Change PORT in `.env`:
```env
PORT=5001
```

### "Email not sending"
1. Check `.env` has correct credentials
2. Check server logs for error messages
3. Gmail users: Verify app password (16 chars with spaces)
4. Verify 2-Factor Authentication is enabled

### "Cannot connect to server"
- Is backend running? Check terminal for errors
- Is PORT correct? Default is 5000
- Try: `curl http://localhost:5000/api/health`

### "Form won't submit"
1. Open browser console (F12)
2. Check for JavaScript errors
3. Check network tab → see API response
4. Ensure backend is running

---

## 📚 Full Documentation

See `BACKEND_SETUP_GUIDE.md` for:
- Detailed email setup
- Security best practices
- Database integration
- Production deployment
- API documentation
- Complete troubleshooting

---

## 🔐 Security Notes

✅ OK for Development/Testing

⚠️ For Production:
- Never commit `.env` to git
- Use environment variables on server
- Add rate limiting
- Use HTTPS
- Add reCAPTCHA
- Implement email verification

---

## 📞 Form Fields Submitted

```javascript
{
  fullName: "string",           // Required
  phone: "10 digits",           // Required
  email: "string@email.com",    // Optional
  city: "string",               // Required
  location: "string",           // Required
  intent: "buy|sell|invest|lease", // Required
  budget: "string",             // Optional
  message: "string",            // Optional
  consent: boolean              // Required
}
```

---

## 🎯 Next Steps

1. ✅ Backend files created
2. ✅ Dependencies listed
3. 👉 **Run:** `npm install` in backend folder
4. 👉 **Configure:** Edit `.env` with email credentials
5. 👉 **Start:** `npm run dev`
6. 👉 **Test:** Submit a form on the website

---

**Questions?** Check `BACKEND_SETUP_GUIDE.md` for detailed help!
