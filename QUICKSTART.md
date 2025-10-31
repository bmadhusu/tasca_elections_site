# Quick Start Guide

Get your voting site running in under 10 minutes!

## 1. Install Dependencies

```bash
cd voting_tasca_elections_2025
npm install
```

## 2. Configure Your Election

### A. Update Candidate Names

Edit `netlify/functions/candidates.ts` and replace the placeholder names:

```typescript
const CANDIDATES = {
  'president': ['Your Candidate Name'],
  'executive-vice-president': ['Your Candidate Name'],
  // ... etc
};
```

### B. Set Up Environment Variables

Create a `.env` file:
```bash
echo 'ADMIN_PASSWORD=MySecurePass123!' > .env
```

Or manually create `.env` and set:
- `ADMIN_PASSWORD`: Your secure admin password

Example:
```
ADMIN_PASSWORD=MySecurePass123!
```

## 3. Test Locally (Optional)

```bash
npm run netlify:dev
```

Visit http://localhost:8888

Test the voting flow and admin panel at http://localhost:8888/admin

## 4. Deploy to Netlify

### Option A: CLI (Fastest)

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Deploy
netlify init
netlify env:set ADMIN_PASSWORD "YourPassword123"
netlify deploy --prod
```

### Option B: Web Dashboard

1. Push to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin YOUR_REPO_URL
   git push -u origin main
   ```

2. Go to [app.netlify.com](https://app.netlify.com)
3. Click "Add new site" → "Import from Git"
4. Select your repository
5. Add environment variable (ADMIN_PASSWORD)
6. Click "Deploy"

## 5. Open Voting

1. Go to `https://your-site.netlify.app/admin`
2. Enter your admin password
3. Click "Enable Voting"
4. Share the link with members!

## That's It!

Your voting site is now live. Members can vote at:
```
https://your-site.netlify.app
```

## Need Help?

- See [README.md](./README.md) for full documentation
- See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment guide
- Check the Troubleshooting section in README.md

