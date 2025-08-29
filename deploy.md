# 🚀 Deployment Guide

This guide will help you deploy the BAJAJ REST API to various hosting platforms.

## 📋 Prerequisites

1. **GitHub Account**: Create a public repository and push your code
2. **Node.js**: Ensure your code runs locally first
3. **API Testing**: Verify all endpoints work correctly

## 🔧 Local Testing

Before deploying, test your API locally:

```bash
# Install dependencies
npm install

# Start the server
npm start

# Test the API
node test.js
```

## 🌐 Deployment Options

### Option 1: Vercel (Recommended - Fastest)

1. **Install Vercel CLI**:
   ```bash
   npm install -g vercel
   ```

2. **Deploy**:
   ```bash
   vercel
   ```

3. **Follow the prompts**:
   - Link to existing project: No
   - Project name: bajaj-rest-api
   - Directory: ./
   - Override settings: No

4. **Your API will be available at**:
   ```
   https://your-project-name.vercel.app/bfhl
   ```

### Option 2: Railway

1. **Go to [Railway.app](https://railway.app)**
2. **Sign in with GitHub**
3. **Click "New Project"**
4. **Select "Deploy from GitHub repo"**
5. **Choose your repository**
6. **Railway will automatically detect Node.js and deploy**

### Option 3: Render

1. **Go to [Render.com](https://render.com)**
2. **Sign in with GitHub**
3. **Click "New +" → "Web Service"**
4. **Connect your GitHub repository**
5. **Configure**:
   - Name: bajaj-rest-api
   - Build Command: `npm install`
   - Start Command: `npm start`
6. **Click "Create Web Service"**

### Option 4: Heroku

1. **Install Heroku CLI**:
   ```bash
   npm install -g heroku
   ```

2. **Login to Heroku**:
   ```bash
   heroku login
   ```

3. **Create Heroku app**:
   ```bash
   heroku create your-app-name
   ```

4. **Deploy**:
   ```bash
   git push heroku main
   ```

## 📝 GitHub Repository Setup

1. **Initialize Git** (if not already done):
   ```bash
   git init
   git add .
   git commit -m "Initial commit: BAJAJ REST API"
   ```

2. **Create GitHub Repository**:
   - Go to GitHub.com
   - Click "New repository"
   - Name: `bajaj-rest-api`
   - Make it Public
   - Don't initialize with README (we already have one)

3. **Push to GitHub**:
   ```bash
   git remote add origin https://github.com/your-username/bajaj-rest-api.git
   git branch -M main
   git push -u origin main
   ```

## ✅ Post-Deployment Verification

After deployment, test your API:

1. **Health Check**:
   ```bash
   curl https://your-deployed-url.com/
   ```

2. **Test Main Endpoint**:
   ```bash
   curl -X POST https://your-deployed-url.com/bfhl \
     -H "Content-Type: application/json" \
     -d '{"data": ["a", "1", "334", "4", "R", "$"]}'
   ```

3. **Expected Response**:
   ```json
   {
     "is_success": true,
     "user_id": "john_doe_29082025",
     "email": "john@xyz.com",
     "roll_number": "ABCD123",
     "odd_numbers": ["1"],
     "even_numbers": ["334", "4"],
     "alphabets": ["A", "R"],
     "special_characters": ["$"],
     "sum": "339",
     "concat_string": "Ra"
   }
   ```

## 🔗 Submission

Once deployed, submit your API endpoint:

1. **Form Link**: https://forms.office.com/r/ZeVpUYp3zV
2. **API URL**: `https://your-deployed-url.com/bfhl`
3. **GitHub Repository**: `https://github.com/your-username/bajaj-rest-api`

## 🛠️ Troubleshooting

### Common Issues:

1. **Port Issues**: Ensure your app uses `process.env.PORT`
2. **Dependencies**: Make sure all dependencies are in `package.json`
3. **Start Script**: Verify `npm start` works locally
4. **Environment Variables**: Check if any are needed

### Debug Commands:

```bash
# Check if server starts locally
npm start

# Test API locally
node test.js

# Check package.json
cat package.json

# Verify all files are committed
git status
```

## 📞 Support

If you encounter issues:
1. Check the platform's documentation
2. Verify your code works locally
3. Check deployment logs
4. Ensure all files are properly committed to GitHub

---

**Good luck with your submission! 🎉**
