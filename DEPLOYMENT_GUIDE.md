# Deployment Guide - Hostinger + Vercel

This guide explains how to deploy your AapkiZameen project with:
- **Frontend (HTML/CSS/JS)** on Hostinger
- **Backend (Node.js API)** on Vercel

---

## 📋 Overview

```
Your Domain (Hostinger)
├── index.html
├── featured.html
├── form-handler.js
└── styles/
    └── styles.css

Vercel Backend API
└── https://your-project.vercel.app/api/contact
```

When users submit the form on Hostinger, it sends data to your Vercel backend API.

---

## 🚀 Part 1: Deploy Backend to Vercel

### Prerequisites
- Vercel account (free at https://vercel.com)
- GitHub account (free at https://github.com)

### Step 1: Push Backend to GitHub

```bash
# Navigate to your project root
cd path/to/AapkiZameen

# Initialize git (if not already done)
git init
git add .
git commit -m "Initial commit with backend"

# Create a new GitHub repository and push
git remote add origin https://github.com/your-username/aapkizameen.git
git branch -M main
git push -u origin main
```

### Step 2: Deploy to Vercel

1. **Go to Vercel**: https://vercel.com
2. **Click "New Project"**
3. **Import your GitHub repository**: Select `aapkizameen`
4. **Configure Project**:
   - Framework: Other
   - Root Directory: `backend`
   - Build Command: `npm install`
   - Output Directory: (leave empty)

5. **Add Environment Variables**:
   - Go to "Settings" → "Environment Variables"
   - Add all variables from `backend/.env`:
     ```
     EMAIL_HOST=smtp.gmail.com
     EMAIL_PORT=587
     EMAIL_USER=your-email@gmail.com
     EMAIL_PASSWORD=your-app-password
     EMAIL_FROM=your-email@gmail.com
     ADMIN_EMAIL=admin@aapkizameen.com,support@aapkizameen.com
     NODE_ENV=production
     CLIENT_URL=https://your-domain.com
     ```

6. **Deploy**: Click "Deploy"
7. **Copy your Vercel URL**: Should look like `https://aapki-zameen.vercel.app`

### Step 3: Update Backend URL

Update `CLIENT_URL` in Vercel environment variables:
```
CLIENT_URL=https://your-domain.com
```

---

## 📁 Part 2: Deploy Frontend to Hostinger

### Prerequisites
- Hostinger account with a domain
- File Manager or FTP access

### Step 1: Prepare Frontend Files

The frontend files to upload to Hostinger:
```
public/
├── index.html
├── featured.html
├── form-handler.js
└── styles/
    └── styles.css
```

### Step 2: Upload to Hostinger

**Method 1: File Manager (Easy)**
1. Log in to Hostinger control panel
2. Go to "File Manager"
3. Navigate to `public_html` folder
4. Upload all files from `public/` folder:
   - `index.html` → `public_html/index.html`
   - `featured.html` → `public_html/featured.html`
   - `form-handler.js` → `public_html/form-handler.js`
   - `styles/` folder → `public_html/styles/`

**Method 2: FTP**
1. Get FTP credentials from Hostinger
2. Use FTP client (FileZilla, WinSCP, etc.)
3. Upload files to `/public_html/` directory

### Step 3: Update Frontend to Use Vercel API

The `form-handler.js` has been updated to use the Vercel backend URL.

**If you need to change the backend URL**, edit `form-handler.js`:

Find this line:
```javascript
const backendUrl = process.env.REACT_APP_BACKEND_URL || 'https://aapki-zameen-backend.vercel.app';
```

Replace with your actual Vercel URL:
```javascript
const backendUrl = 'https://your-vercel-project-name.vercel.app';
```

### Step 4: Test on Hostinger

1. Visit your domain: `https://your-domain.com`
2. Fill out the contact form
3. Click "Request Consultation"
4. Check your email for notifications

---

## 🔐 Environment Variables

### Frontend (.env setup on Hostinger)
If you need environment variables on Hostinger, create a `config.js` file:

```javascript
// config.js
const config = {
  BACKEND_URL: 'https://your-vercel-project.vercel.app'
};
```

Then update `form-handler.js`:
```javascript
const backendUrl = config.BACKEND_URL;
```

### Backend (.env on Vercel)

Set in Vercel Settings → Environment Variables:
- `EMAIL_HOST`
- `EMAIL_PORT`
- `EMAIL_USER`
- `EMAIL_PASSWORD`
- `EMAIL_FROM`
- `ADMIN_EMAIL`
- `NODE_ENV=production`
- `CLIENT_URL=https://your-domain.com`

---

## 📊 Architecture After Deployment

```
User visits: https://your-domain.com
     ↓
Hostinger serves static files (HTML/CSS/JS)
     ↓
User fills form
     ↓
form-handler.js sends POST request
     ↓
https://your-vercel-project.vercel.app/api/contact
     ↓
Vercel backend validates and sends emails
     ↓
Response sent back to frontend
     ↓
Success message shown to user
```

---

## 🧪 Testing the Deployment

### Test 1: Check Backend API
```
GET https://your-vercel-project.vercel.app/api/health
```

Expected response:
```json
{"status":"Server is running","timestamp":"..."}
```

### Test 2: Submit Form
1. Go to your Hostinger domain
2. Fill the contact form
3. Click "Request Consultation"
4. Check your email

### Test 3: Check Server Logs
- Vercel: Dashboard → Logs → Runtime Logs
- View email sending status and errors

---

## ⚠️ Common Issues & Fixes

### Issue: CORS Error
**Error**: `Access to XMLHttpRequest at 'https://...' from origin 'https://your-domain.com' has been blocked by CORS policy`

**Fix**: Update `CLIENT_URL` in Vercel environment variables:
```
CLIENT_URL=https://your-domain.com
```

Then redeploy on Vercel.

### Issue: 404 API Not Found
**Error**: `404 Not Found` when submitting form

**Fix**: 
1. Check Vercel URL is correct in `form-handler.js`
2. Verify `vercel.json` is in backend folder
3. Check Vercel logs for errors

### Issue: Emails Not Sending
**Error**: Form submits but no email received

**Fix**:
1. Check environment variables in Vercel are correct
2. Verify Gmail 2FA is enabled and app password is correct
3. Check Vercel logs: Dashboard → Logs → Runtime Logs

### Issue: Function Invocation Failed
**Error**: `Error 503: Function invocation failed`

**Fix**:
1. Check `package.json` has all dependencies
2. Verify Node modules are included
3. Check Vercel build logs for errors

---

## 📦 File Structure Reference

After deployment:

**On Hostinger:**
```
your-domain.com/
├── index.html
├── featured.html
├── form-handler.js
└── styles/
    └── styles.css
```

**On Vercel:**
```
https://your-vercel-project.vercel.app/
└── /api/contact (POST endpoint)
```

---

## 🔄 Updating Your Deployment

### To Update Frontend Files on Hostinger
1. Edit files locally
2. Upload via File Manager or FTP
3. Refresh browser (Ctrl+F5 to clear cache)

### To Update Backend on Vercel
1. Edit files locally
2. Push to GitHub: `git push origin main`
3. Vercel auto-deploys (check dashboard)
4. Verify in "Deployments" tab

### To Update Environment Variables
- **Hostinger**: Edit backend URL in `form-handler.js` directly
- **Vercel**: Go to Settings → Environment Variables → Update → Redeploy

---

## 🚨 Production Checklist

Before going live:

✅ Email credentials configured in Vercel  
✅ CLIENT_URL set to your domain in Vercel  
✅ form-handler.js has correct Vercel URL  
✅ Backend URL updated in form-handler.js  
✅ Tested form submission on Hostinger domain  
✅ Checked email inbox for test submissions  
✅ Verified no console errors on website  
✅ Checked Vercel logs for errors  
✅ HTTPS enabled on Hostinger domain  
✅ Domain DNS properly configured  

---

## 📞 Support & Troubleshooting

### Vercel Support
- Dashboard: https://vercel.com/dashboard
- Logs: Project → Logs → Runtime Logs
- Docs: https://vercel.com/docs

### Hostinger Support
- Control Panel: https://hpanel.hostinger.com
- File Manager or FTP
- Email support available

### Check These Files
- `backend/vercel.json` - Vercel configuration
- `backend/.env` - Environment variables
- `public/form-handler.js` - Frontend API integration

---

## 🎯 Next Steps

1. ✅ Deploy backend to Vercel
2. ✅ Deploy frontend to Hostinger
3. ✅ Update environment variables
4. ✅ Test form submission
5. ✅ Monitor email notifications
6. ✅ Check server logs
7. 📈 Scale or customize as needed

---

## 💡 Pro Tips

1. **Monitor Emails**: Set up email forwarding if needed
2. **Check Logs**: Always check Vercel logs when debugging
3. **Test Locally First**: Test with `npm run dev` before deploying
4. **Use Custom Domain**: Configure custom domain on Vercel for better branding
5. **Backup Files**: Keep local copies of all files
6. **Version Control**: Use Git for changes tracking

---

**Your AapkiZameen is now live and ready to receive consultations!** 🎉

For detailed backend documentation, see `backend/README.md`
