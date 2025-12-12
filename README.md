# Live Order Board

A real-time restaurant order management system built with React, TypeScript, Firebase, and Tailwind CSS. Restaurant staff can add orders and track them through different stages: New, Preparing, Ready, and Collected.

## Features

- **Real-time Updates**: Orders update instantly across all connected devices using Firebase Firestore
- **Order Tracking**: Move orders through four stages: New → Preparing → Ready → Collected
- **Rich Order Details**: Track customer names, item summaries, notes, and timestamps
- **Beautiful UI**: Clean, modern interface with smooth transitions and responsive design
- **Mobile Friendly**: Fully responsive layout that works on all devices

## Setup

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd live-order-board
npm install
```

### 2. Firebase Configuration

1. Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)
2. Enable **Firestore Database**:
   - Go to Firestore Database
   - Click "Create database"
   - Start in production mode (or test mode for development)
   - Choose a location
3. Get your Firebase configuration:
   - Go to Project Settings → General
   - Scroll down to "Your apps"
   - Click the web icon (</>) to create a web app
   - Copy the configuration values

### 3. Environment Variables

Create a `.env` file in the root directory:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

### 4. Firestore Security Rules

In Firebase Console, go to Firestore Database → Rules and update:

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

**Note**: These rules allow anyone to read/write. For production, implement proper authentication and security rules.

## Development

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## Building

```bash
npm run build
```

## Deploying to GitHub Pages

### 1. Update Repository Name

If your GitHub repository name is different from `live-order-board`, update the `base` in `vite.config.ts`:

```typescript
export default defineConfig({
  base: '/your-repo-name/',
  // ...
});
```

### 2. Deploy

```bash
npm run deploy
```

This will:
1. Build the production version
2. Deploy to GitHub Pages
3. Your site will be available at `https://yourusername.github.io/live-order-board/`

### 3. GitHub Pages Settings

1. Go to your repository on GitHub
2. Click Settings → Pages
3. Under "Source", select `gh-pages` branch
4. Click Save

**Important**: Make sure to add your `.env` file values as GitHub Actions secrets if you want automated deployments, or ensure your Firebase configuration is properly set for the production environment.

## Environment Variables for GitHub Pages

For GitHub Pages deployment, you have two options:

### Option 1: Build Locally
Build the app locally with your `.env` file and deploy using `npm run deploy`. The environment variables will be bundled into the build.

### Option 2: GitHub Actions (Advanced)
Set up GitHub Actions with repository secrets for automated deployments. Add your Firebase config as repository secrets and create a deployment workflow.

## Usage

1. **Add New Order**: Click the "New Order" button to add a new order with customer name, items, and optional notes
2. **Move Orders**: Click the status buttons on each order card to move them through the workflow
3. **Real-time Sync**: All changes sync instantly across all connected devices

## Tech Stack

- **React** - UI framework
- **TypeScript** - Type safety
- **Firebase Firestore** - Real-time database
- **Tailwind CSS** - Styling
- **Vite** - Build tool
- **Lucide React** - Icons

## License

MIT
