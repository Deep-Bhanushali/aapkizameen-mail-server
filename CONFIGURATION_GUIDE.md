# Configuration Guide - Hostinger + Vercel Setup

## 🎯 What You're Configuring

```
HOSTINGER (Frontend)                VERCEL (Backend)
your-domain.com                     your-project.vercel.app
├── index.html                      ├── server.js
├── featured.html                   ├── emailService.js
├── form-handler.js ─────────────→ ├── vercel.json
└── styles/                         └── .env (Vercel)
```

---

## 📝 Configuration Checklist

### 1. Gmail App Password (Required for Emails)

**Why?** Gmail doesn't allow regular passwords in apps for security.

**Steps:**
1. Go to https://myaccount.google.com/security
2. Enable 2-Step Verification (if not done)
3. Go to https://myaccount.google.com/apppasswords
4. Select "Mail" and "Windows Computer"
5. Google generates a **16-character password**
6. Copy it: `xxxx xxxx xxxx xxxx`

**This becomes:**
```
EMAIL_USER=your-gmail@gmail.com
EMAIL_PASSWORD=xxxx xxxx xxxx xxxx
```

---

### 2. Get Your Vercel Project URL

**After deploying to Vercel:**

1. Go to https://vercel.com/dashboard
2. Click on your project
3. Copy the URL shown at the top
4. It looks like: `https://aapki-zameen.vercel.app`

**This becomes:**
```
BACKEND_URL=https://aapki-zameen.vercel.app
```

---

### 3. Get Your Hostinger Domain

**You already have this:**
```
HOSTINGER_URL=https://your-domain.com
```

---

## 🔄 Configuration Files

### File 1: backend/.env (Vercel Environment)

Add these to Vercel Settings → Environment Variables:

```env
# Email Settings (from Gmail)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-gmail@gmail.com
EMAIL_PASSWORD=xxxx xxxx xxxx xxxx

EMAIL_FROM=your-gmail@gmail.com
ADMIN_EMAIL=admin@aapkizameen.com,support@aapkizameen.com

# Server Settings
NODE_ENV=production
PORT=5000
CLIENT_URL=https://your-domain.com
```

### File 2: public/form-handler.js (Frontend)

The API URL is already set up in form-handler.js:

```javascript
// Line ~50 in form-handler.js
const backendUrl = process.env.REACT_APP_BACKEND_URL || 'https://aapki-zameen.vercel.app';
```

**If you need to change it:**

Replace `'https://aapki-zameen.vercel.app'` with your actual Vercel URL:

```javascript
const backendUrl = 'https://your-actual-vercel-url.vercel.app';
```

---

## 📊 Environment Variables Mapping

### Development (Local Testing)

**In `backend/.env` for local testing:**
```env
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
EMAIL_FROM=your-email@gmail.com
ADMIN_EMAIL=admin@aapkizameen.com,support@aapkizameen.com
NODE_ENV=development
PORT=5000
CLIENT_URL=http://localhost:5000
```

**Frontend API URL:**
```javascript
const backendUrl = 'http://localhost:5000';
```

### Production (Hostinger + Vercel)

**In Vercel Settings → Environment Variables:**
```env
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=xxxx xxxx xxxx xxxx
EMAIL_FROM=your-email@gmail.com
ADMIN_EMAIL=admin@aapkizameen.com,support@aapkizameen.com
NODE_ENV=production
PORT=5000
CLIENT_URL=https://your-domain.com
```

**Frontend API URL (form-handler.js):**
```javascript
const backendUrl = 'https://your-vercel-project.vercel.app';
```

---

## 🔐 Sensitive Information

### Keep Secret ❌
```
EMAIL_PASSWORD=xxxx xxxx xxxx xxxx  (16-char app password)
```

### Safe to Share ✅
```
EMAIL_USER=your@gmail.com
EMAIL_HOST=smtp.gmail.com
EMAIL_FROM=your@gmail.com
ADMIN_EMAIL=admin@aapkizameen.com
CLIENT_URL=https://your-domain.com
```

---

## ✨ Step-by-Step Setup

### For Vercel Deployment

1. **Create Environment Variables:**
   - Go to Vercel Project → Settings
   - Click "Environment Variables"
   - Add each variable from the table below

2. **Copy-Paste Values:**

   | Variable | Value | Source |
   |----------|-------|--------|
   | EMAIL_HOST | smtp.gmail.com | (Standard) |
   | EMAIL_PORT | 587 | (Standard) |
   | EMAIL_USER | your@gmail.com | Your Gmail |
   | EMAIL_PASSWORD | xxxx xxxx xxxx xxxx | Gmail app password |
   | EMAIL_FROM | your@gmail.com | Your Gmail |
   | ADMIN_EMAIL | admin@aapkizameen.com | Your choice |
   | NODE_ENV | production | (Standard) |
   | PORT | 5000 | (Standard) |
   | CLIENT_URL | https://your-domain.com | Your domain |

3. **Redeploy:**
   - Click "Redeploy" button
   - Wait for deployment to complete

### For Hostinger Deployment

1. **Upload Frontend Files** to `public_html/`:
   - index.html
   - featured.html
   - form-handler.js
   - styles/ folder

2. **Verify API URL in form-handler.js:**
   - Search for: `const backendUrl`
   - Should be: `https://your-vercel-url.vercel.app`

3. **Test:**
   - Visit `https://your-domain.com`
   - Fill form and submit
   - Check email

---

## 🔍 Verification Checklist

### Before Deploying

- [ ] Gmail 2FA enabled
- [ ] App password generated (16 characters)
- [ ] GitHub repository created and pushed
- [ ] Vercel account ready
- [ ] Hostinger access ready
- [ ] Email ready to receive notifications

### During Deployment

- [ ] Backend deployed to Vercel
- [ ] Vercel URL copied
- [ ] Environment variables added to Vercel
- [ ] form-handler.js updated with Vercel URL
- [ ] Frontend files uploaded to Hostinger
- [ ] Domain points to Hostinger

### After Deployment

- [ ] Vercel API health check responds (GET /api/health)
- [ ] Website loads on Hostinger domain
- [ ] Contact form visible
- [ ] Form submits without errors
- [ ] Email received in inbox
- [ ] Vercel logs show "Email sent successfully"

---

## 🚨 Common Configuration Mistakes

### Mistake 1: Wrong Backend URL
❌ Using `http://localhost:5000` in production
✅ Use `https://your-vercel-url.vercel.app`

### Mistake 2: Missing Environment Variables
❌ Not adding variables to Vercel
✅ Add all variables in Vercel → Settings → Environment Variables

### Mistake 3: Wrong EMAIL_PASSWORD
❌ Using regular Gmail password
✅ Use 16-character app password from Google

### Mistake 4: CLIENT_URL Mismatch
❌ CLIENT_URL set to `localhost`
✅ Set to `https://your-domain.com`

### Mistake 5: Frontend Not Updated
❌ form-handler.js still points to `localhost:5000`
✅ Update to your Vercel URL

---

## 🔗 How It All Connects

```
User → Hostinger Domain
       ↓
HTML loads (index.html)
       ↓
form-handler.js initializes
       ↓
User fills form
       ↓
JavaScript sends to:
https://your-vercel.vercel.app/api/contact
       ↓
Vercel Backend receives
       ↓
Uses EMAIL_USER, EMAIL_PASSWORD
       ↓
Sends email via Gmail SMTP
       ↓
Response returned to frontend
       ↓
Success message shown
```

---

## 📞 Configuration Support

### If Email Won't Send

Check these in order:
1. EMAIL_PASSWORD is 16-character app password ✓
2. EMAIL_USER matches Gmail address ✓
3. Gmail 2FA is enabled ✓
4. All variables added to Vercel ✓
5. Vercel redeployed after adding variables ✓

### If API Not Responding

Check these:
1. Vercel URL is correct in form-handler.js ✓
2. Backend deployed successfully on Vercel ✓
3. Check Vercel logs for errors ✓
4. CLIENT_URL matches your domain ✓

### If CORS Error

Check:
1. CLIENT_URL in Vercel matches your domain ✓
2. Vercel redeployed ✓
3. Browser developer console for exact error ✓

---

## 💾 Save These URLs

After deployment, save these:

```
My Configuration
═══════════════════════════════════

Website: https://YOUR-DOMAIN.com
Backend: https://YOUR-VERCEL-PROJECT.vercel.app

Gmail: your-email@gmail.com
App Password: xxxx xxxx xxxx xxxx

Admin Email: admin@aapkizameen.com
```

---

## ✅ You're Ready!

Once configured:
1. ✅ Backend runs on Vercel
2. ✅ Frontend runs on Hostinger
3. ✅ Emails send automatically
4. ✅ Users get confirmations
5. ✅ Forms work seamlessly

**Everything is connected and ready!** 🎉
