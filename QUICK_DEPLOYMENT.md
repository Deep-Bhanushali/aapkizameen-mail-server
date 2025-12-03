# 🚀 Quick Deployment Checklist

## Frontend (Hostinger) + Backend (Vercel)

---

## 📋 Pre-Deployment

- [ ] GitHub account created
- [ ] Vercel account created (free)
- [ ] Hostinger domain ready
- [ ] Email credentials ready (Gmail app password)

---

## 🔧 Configuration Updates Done

✅ **server.js** - Removed static file serving (only API now)  
✅ **form-handler.js** - Updated to use Vercel backend URL  
✅ **vercel.json** - Created for Vercel deployment  
✅ **.env** - Updated for production URLs  

---

## 🎯 Deployment Steps

### Step 1: Push to GitHub (2 minutes)
```bash
cd path/to/AapkiZameen
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/your-username/aapkizameen.git
git branch -M main
git push -u origin main
```

### Step 2: Deploy Backend on Vercel (3 minutes)
1. Go to https://vercel.com
2. Click "New Project"
3. Import GitHub repository: `aapkizameen`
4. Root Directory: `backend`
5. Add Environment Variables:
   ```
   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=587
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASSWORD=your-16-char-app-password
   EMAIL_FROM=your-email@gmail.com
   ADMIN_EMAIL=admin@aapkizameen.com
   NODE_ENV=production
   CLIENT_URL=https://your-domain.com
   ```
6. Deploy!
7. **Copy your Vercel URL** (e.g., `https://aapki-zameen.vercel.app`)

### Step 3: Update Frontend API URL
Edit `form-handler.js` or keep the default (change if needed):
```javascript
const backendUrl = 'https://your-vercel-project.vercel.app';
```

### Step 4: Deploy Frontend on Hostinger (3 minutes)

**Via File Manager:**
1. Log in to Hostinger
2. File Manager → `public_html`
3. Upload from `public/` folder:
   - `index.html`
   - `featured.html`
   - `form-handler.js`
   - `styles/` folder

**Via FTP:**
1. Use FTP client with Hostinger credentials
2. Upload files to `/public_html/`

---

## ✅ Testing

1. **Test Backend API**:
   ```
   https://your-vercel-project.vercel.app/api/health
   ```
   Should show: `{"status":"Server is running"...}`

2. **Test Frontend**:
   ```
   https://your-domain.com
   ```
   Should display your website

3. **Test Form Submission**:
   - Fill the contact form
   - Click "Request Consultation"
   - Check email inbox

---

## 🔑 Key URLs After Deployment

| Component | URL | Note |
|-----------|-----|------|
| Website | `https://your-domain.com` | Hostinger |
| Backend API | `https://your-vercel-project.vercel.app/api/contact` | Vercel |
| Form Endpoint | `https://your-vercel-project.vercel.app/api/health` | Check backend status |

---

## 🛠️ If Something Goes Wrong

### Form Won't Submit
- Check Vercel URL in `form-handler.js`
- Check Vercel logs: Dashboard → Logs → Runtime
- Verify CORS: CLIENT_URL in Vercel env vars

### Emails Not Sending
- Verify email credentials in Vercel
- Check Vercel logs
- Gmail: Ensure 2FA enabled and app password correct

### 404 Error on Frontend
- Check files uploaded to `public_html`
- Verify file names match
- Clear browser cache (Ctrl+F5)

### Backend API Returns Error
- Check Vercel environment variables
- View deployment logs in Vercel dashboard
- Verify `vercel.json` exists in backend folder

---

## 📁 Files You Need to Know

**Frontend (Upload to Hostinger):**
- `public/index.html`
- `public/featured.html`
- `public/form-handler.js` ← Updated with Vercel URL
- `public/styles/styles.css`

**Backend (Deployed to Vercel):**
- `backend/server.js` ← Removed static file serving
- `backend/emailService.js`
- `backend/package.json`
- `backend/vercel.json` ← New Vercel config
- `backend/.env` ← Add environment variables to Vercel

---

## 🎓 After Deployment

1. **Monitor emails** - Check if submissions work
2. **Check logs** - Vercel dashboard for errors
3. **Keep backups** - Local copies of files
4. **Update regularly** - Push changes to GitHub
5. **Test new features** - Before deploying

---

## 📚 Full Documentation

See `DEPLOYMENT_GUIDE.md` for detailed instructions with:
- Step-by-step screenshots guidance
- Troubleshooting section
- Best practices
- Architecture diagram
- Maintenance tips

---

## 🚀 You're All Set!

Your AapkiZameen is ready to deploy:
- Frontend on Hostinger ✅
- Backend on Vercel ✅
- Email notifications working ✅

**Next: Follow the 4 steps above!**
