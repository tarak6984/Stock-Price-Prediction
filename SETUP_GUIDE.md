# 🚀 Quick Setup Guide - Real APIs Integration

Follow this step-by-step guide to integrate all real backend services.

## 📋 **Services Checklist**

- [ ] **Finnhub API** - Stock market data
- [ ] **MongoDB Atlas** - Database  
- [ ] **Google Gemini AI** - AI insights
- [ ] **Inngest** - Background jobs
- [ ] **Gmail** - Email notifications

---

## 1️⃣ **Finnhub API Setup (5 minutes)**

### Get your FREE API key:
1. 🌐 Go to [https://finnhub.io](https://finnhub.io)
2. 📝 Click **"Get free API key"**
3. ✉️ Sign up and verify your email
4. 📋 Copy your API key from dashboard

### Update .env:
```env
NEXT_PUBLIC_FINNHUB_API_KEY=your_actual_api_key_here
```

---

## 2️⃣ **MongoDB Atlas Setup (10 minutes)**

### Create FREE database:
1. 🌐 Go to [https://cloud.mongodb.com](https://cloud.mongodb.com)
2. 📝 Sign up and click **"Build a database"**
3. 🆓 Choose **"M0 Sandbox"** (Free)
4. 🌍 Select **AWS** + nearest region

### Configure access:
1. **Database Access** → Add user:
   - Username: `stocktracker`
   - Generate strong password ✍️
   - Role: "Read and write to any database"
2. **Network Access** → Add IP:
   - Allow access from anywhere: `0.0.0.0/0`

### Get connection string:
1. **Database** → **Connect** → **Drivers**
2. Copy connection string
3. Replace `<password>` with your actual password

### Update .env:
```env
MONGODB_URI=mongodb+srv://stocktracker:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/stocktracker?retryWrites=true&w=majority
```

---

## 3️⃣ **Google Gemini AI Setup (3 minutes)**

### Get your FREE API key:
1. 🌐 Go to [https://aistudio.google.com](https://aistudio.google.com)
2. 🔑 Sign in with Google account
3. 📝 Click **"Get API key"**
4. 📋 Create API key in new project

### Update .env:
```env
GEMINI_API_KEY=your_gemini_api_key_here
```

---

## 4️⃣ **Inngest Setup (5 minutes)**

### Create FREE account:
1. 🌐 Go to [https://www.inngest.com](https://www.inngest.com)
2. 📝 Sign up with GitHub
3. 🆕 Create new **"App"**
4. 📋 Copy **Event Key** and **Signing Key**

### Update .env:
```env
INNGEST_EVENT_KEY=your_event_key_here
INNGEST_SIGNING_KEY=your_signing_key_here
```

---

## 5️⃣ **Gmail Email Service (3 minutes)**

### Setup App Password:
1. 🔐 Go to **Google Account Settings**
2. 🛡️ **Security** → Enable **"2-Step Verification"**
3. 🔍 Search **"App passwords"**
4. 📧 Generate password for **"Mail"**
5. 📋 Copy the 16-character password

### Update .env:
```env
NODEMAILER_EMAIL=your-email@gmail.com
NODEMAILER_PASSWORD=your-16-char-app-password
```

---

## 🧪 **Test Your Setup**

Run the API tester to verify all services:

```bash
node test-apis.js
```

Expected output:
```
🔄 Starting API Integration Tests...

🏦 Testing Finnhub API...
✅ Finnhub API working! AAPL price: $178.54

🍃 Testing MongoDB connection...
✅ MongoDB connection successful!

🤖 Testing Google Gemini AI...
✅ Gemini AI API working! Available models: 15

📧 Testing Email Service...
✅ Email service configuration valid!

📊 Test Results Summary:
==================================================
FINNHUB: ✅ PASS
MONGODB: ✅ PASS
GEMINI: ✅ PASS
EMAIL: ✅ PASS

Overall: 4/4 services configured correctly
🎉 All APIs are ready! You can now run: npm run dev
```

---

## 🚀 **Run Your App**

Once all tests pass:

```bash
# Start the main application
npm run dev

# Start background jobs (in separate terminal)
npx inngest-cli@latest dev
```

Your app will be available at: **http://localhost:3000**

---

## 🔧 **Troubleshooting**

### Common Issues:

1. **Finnhub 401 Error**: Invalid API key
   - Solution: Get new key from finnhub.io

2. **MongoDB Connection Refused**: Wrong connection string
   - Solution: Check Atlas dashboard for correct string

3. **Gemini API Error**: Invalid API key
   - Solution: Create new key at aistudio.google.com

4. **Email Authentication Failed**: Wrong app password
   - Solution: Generate new app password in Google settings

---

## 💡 **Pro Tips**

- 📝 Save all your API keys in a secure password manager
- 🔐 Never commit `.env` file to version control
- 🧪 Run `node test-apis.js` anytime to verify your setup
- 📊 Monitor your API usage in respective dashboards

---

## 🎯 **What's Next?**

With all APIs configured, your app will have:
- 📈 Real-time stock data from Finnhub
- 🤖 AI-powered insights from Gemini  
- 📧 Email alerts and notifications
- 🍃 Persistent user data in MongoDB
- ⚡ Background job processing with Inngest

Happy coding! 🚀