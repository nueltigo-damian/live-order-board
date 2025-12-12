# Deployment Guide

This guide will walk you through deploying the Live Order Board to GitHub Pages with Firebase.

## Prerequisites

- A GitHub account
- A Firebase account (free tier works fine)
- Node.js installed on your computer

## Step 1: Set Up Firebase

### 1.1 Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project"
3. Enter a project name (e.g., "live-order-board")
4. Click "Continue"
5. Disable Google Analytics (optional) and click "Create project"
6. Wait for the project to be created, then click "Continue"

### 1.2 Enable Firestore

1. In the left sidebar, click "Firestore Database"
2. Click "Create database"
3. Select "Start in production mode"
4. Choose a location closest to your users
5. Click "Enable"

### 1.3 Configure Firestore Rules

1. In Firestore Database, click on the "Rules" tab
2. Replace the default rules with:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /orders/{order} {
      allow read, write: if true;
    }
  }
}
```

3. Click "Publish"

**Security Note**: These rules allow anyone with the link to read/write orders. For production use with real data, implement proper authentication.

### 1.4 Get Firebase Configuration

1. Click the gear icon next to "Project Overview" in the left sidebar
2. Click "Project settings"
3. Scroll down to "Your apps"
4. Click the web icon (`</>`) to add a web app
5. Give it a nickname (e.g., "Live Order Board")
6. Don't check "Firebase Hosting"
7. Click "Register app"
8. Copy the config values - you'll need:
   - `apiKey`
   - `authDomain`
   - `projectId`
   - `storageBucket`
   - `messagingSenderId`
   - `appId`

## Step 2: Configure Your Local Project

### 2.1 Clone and Install

```bash
git clone <your-repo-url>
cd live-order-board
npm install
```

### 2.2 Create Environment File

Create a `.env` file in the project root:

```env
VITE_FIREBASE_API_KEY=your_api_key_here
VITE_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

Replace the placeholder values with your actual Firebase config values from Step 1.4.

### 2.3 Test Locally

```bash
npm run dev
```

Open `http://localhost:5173` and verify:
- The app loads without errors
- You can add a new order
- Orders appear in the "New Orders" column
- You can move orders between columns

## Step 3: Deploy to GitHub Pages

### 3.1 Create GitHub Repository

1. Go to [GitHub](https://github.com)
2. Click the "+" icon → "New repository"
3. Name it `live-order-board` (or your preferred name)
4. Make it Public or Private (your choice)
5. **Do NOT** initialize with README (you already have one)
6. Click "Create repository"

### 3.2 Update Base Path (if needed)

If your repository name is NOT `live-order-board`, update `vite.config.ts`:

```typescript
export default defineConfig({
  base: '/your-actual-repo-name/',
  // ...
});
```

### 3.3 Push to GitHub

```bash
git remote add origin https://github.com/nueltigo-damian/live-order-board
git branch -M main
git add .
git commit -m "Initial commit"
git push -u origin main
```

### 3.4 Deploy

```bash
npm run deploy
```

This command will:
1. Build your app with production optimizations
2. Create a `gh-pages` branch
3. Push the built files to that branch

### 3.5 Enable GitHub Pages

1. Go to your repository on GitHub
2. Click "Settings" tab
3. Click "Pages" in the left sidebar
4. Under "Source", select `gh-pages` branch
5. Keep the folder as `/ (root)`
6. Click "Save"

### 3.6 Access Your App

After a few minutes, your app will be live at:
```
https://yourusername.github.io/live-order-board/
```

## Important Notes

### Environment Variables in Production

The `.env` file is not committed to GitHub (it's in `.gitignore`). When you run `npm run deploy`, the environment variables are bundled into the JavaScript during the build process.

**This means:**
- Your Firebase config will be visible in the browser's JavaScript
- This is normal and expected for client-side Firebase apps
- Use Firestore security rules to protect your data
- For sensitive operations, use Firebase Cloud Functions

### Security Best Practices

1. **Firestore Rules**: Always implement proper security rules
2. **API Keys**: Firebase API keys for web apps are safe to expose (they're meant to identify your project)
3. **Authentication**: For production, add Firebase Authentication and update Firestore rules:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /orders/{order} {
      allow read, write: if request.auth != null;
    }
  }
}
```

### Updating Your App

To deploy updates:

```bash
git add .
git commit -m "Your update message"
git push
npm run deploy
```

### Custom Domain (Optional)

To use a custom domain:
1. In GitHub Pages settings, enter your custom domain
2. Create a `CNAME` record with your DNS provider pointing to `yourusername.github.io`
3. Wait for DNS propagation (can take 24-48 hours)

## Troubleshooting

### "Failed to connect to Firebase"

- Check that all environment variables are correct
- Verify Firestore is enabled in Firebase Console
- Check browser console for specific error messages

### "404 Not Found" on GitHub Pages

- Verify the `base` in `vite.config.ts` matches your repository name
- Make sure you've enabled GitHub Pages from the `gh-pages` branch
- Wait a few minutes for GitHub Pages to build

### Orders Not Syncing

- Check Firestore rules are published
- Open browser console to check for errors
- Verify your Firebase config is correct

### Changes Not Appearing

- Clear browser cache
- Make sure you ran `npm run deploy` after making changes
- Check that the deploy command completed successfully

## Support

If you encounter issues:
1. Check the browser console for errors
2. Verify your Firebase configuration
3. Ensure Firestore rules are correctly set
4. Check that GitHub Pages is enabled for the `gh-pages` branch
