# Deployment Guide - Step by Step

This guide will walk you through deploying the TASCA Elections 2025 voting app to Netlify's free tier.

## Before You Start

Make sure you have:
- [ ] Updated candidate names in `netlify/functions/candidates.ts`
- [ ] A secure admin password (at least 12 characters recommended)
- [ ] A Netlify account (sign up at [netlify.com](https://netlify.com) - it's free)

## Quick Start - Deploy in 5 Minutes

### Step 1: Install Dependencies

```bash
npm install
```

### Step 2: Test Locally (Optional but Recommended)

Create a `.env` file in the project root:

```bash
ADMIN_PASSWORD=test_password_123
```

Run locally:
```bash
npm run netlify:dev
```

Visit http://localhost:8888 and test the voting flow.

### Step 3: Deploy to Netlify

#### Option A: Using Netlify CLI (Fastest)

1. Install Netlify CLI:
   ```bash
   npm install -g netlify-cli
   ```

2. Login:
   ```bash
   netlify login
   ```

3. Initialize and deploy:
   ```bash
   netlify init
   ```
   
   When prompted:
   - Choose "Create & configure a new site"
   - Choose your team
   - Enter a site name (or let Netlify generate one)

4. Set environment variables:
   ```bash
   netlify env:set ADMIN_PASSWORD "YourSecurePassword123!"
   ```
   
   Replace with your actual admin password.

5. Deploy:
   ```bash
   netlify deploy --prod
   ```

🎉 Done! Your site is now live!

#### Option B: Using Netlify Web Dashboard

1. **Prepare your code**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit - TASCA Elections 2025"
   ```

2. **Push to GitHub** (if using GitHub):
   - Create a new repository on GitHub
   - Push your code:
     ```bash
     git remote add origin YOUR_GITHUB_REPO_URL
     git push -u origin main
     ```

3. **Deploy on Netlify**:
   - Go to [app.netlify.com](https://app.netlify.com)
   - Click "Add new site" → "Import an existing project"
   - Choose your Git provider (GitHub, GitLab, etc.)
   - Select your repository
   - Build settings are auto-detected:
     - Build command: `npm run build`
     - Publish directory: `dist`
     - Functions directory: `netlify/functions`

4. **Add environment variables**:
   - Before deploying, click "Add environment variables"
   - Add this variable:
     - Key: `ADMIN_PASSWORD`
       Value: `YourSecurePassword123!`

5. Click "Deploy site"

🎉 Your site will build and deploy automatically!

## Step 4: Configure Your Site

### Update Candidate Names

Before voters arrive, make sure to update the candidate names:

1. Edit `netlify/functions/candidates.ts`
2. Replace placeholder names with actual candidate names:

```typescript
const CANDIDATES = {
  'president': ['John Smith'],
  'executive-vice-president': ['Mary Johnson'],
  'vice-president-basic-sail': ['Bob Williams'],
  'assistant-vice-president-basic-sail': ['Alice Brown'],
  'secretary': ['Charlie Davis'],
  'assistant-secretary': ['Diana Wilson'],
  'treasurer': ['Edward Martinez'],
  'assistant-treasurer': ['Fiona Anderson']
};
```

3. Redeploy:
   ```bash
   git add .
   git commit -m "Update candidate names"
   git push
   ```
   Or run `netlify deploy --prod` if using CLI

## Step 5: Open Your Election

### Access the Admin Panel

1. Go to your site: `https://your-site-name.netlify.app/admin`
2. Enter your admin password
3. Click "Enable Voting"

✅ Voting is now open!

### Share Voting Links

Share these links with your members:

**Main Page:**
```
https://your-site-name.netlify.app
```

**Direct Position Links:**
```
https://your-site-name.netlify.app/vote/president
https://your-site-name.netlify.app/vote/executive-vice-president
https://your-site-name.netlify.app/vote/vice-president-basic-sail
https://your-site-name.netlify.app/vote/assistant-vice-president-basic-sail
https://your-site-name.netlify.app/vote/secretary
https://your-site-name.netlify.app/vote/assistant-secretary
https://your-site-name.netlify.app/vote/treasurer
https://your-site-name.netlify.app/vote/assistant-treasurer
```

## Step 6: Monitor and Close

### View Results

1. Go to `/admin`
2. Enter admin password
3. Click "Refresh Results" to see current tallies

### Close Voting

When the election period ends:
1. Go to `/admin`
2. Click "Disable Voting"

No more votes will be accepted.

## Troubleshooting

### Issue: "Command not found: netlify"

**Solution**: Install Netlify CLI globally:
```bash
npm install -g netlify-cli
```

### Issue: Build fails on Netlify

**Solution**: Check that all dependencies are in `package.json` (not `devDependencies` if needed at build time).

### Issue: Functions return 500 errors

**Solution**: 
1. Check environment variables are set correctly
2. View function logs in Netlify dashboard: Functions → Function logs

### Issue: "Invalid email format"

**Solution**: 
- Ensure the email address is properly formatted
- Check for typos or missing @ symbol
- Email must be in format: user@domain.com

### Issue: Can't access admin panel

**Solution**:
- Double-check the `ADMIN_PASSWORD` environment variable
- Make sure there are no extra spaces
- Try resetting it with `netlify env:set ADMIN_PASSWORD "newpassword"`

## Security Checklist

- [ ] Admin password is strong (12+ characters)
- [ ] Admin password is NOT shared publicly
- [ ] Voting link is only shared with club members
- [ ] `.env` file is in `.gitignore` (it is by default)
- [ ] Never commit secrets to git

## Custom Domain (Optional)

To use your own domain:

1. Go to Site settings → Domain management
2. Click "Add custom domain"
3. Follow the instructions to configure DNS
4. Netlify provides free SSL certificates automatically

## Cost Estimate

**Free Tier Limits (more than enough for a club election):**
- 100 GB bandwidth/month
- 300 build minutes/month
- 125,000 function requests/month
- Unlimited sites

**Estimated usage for 50 members voting:**
- ~50 page loads = negligible bandwidth
- ~400 function calls (50 members × 8 positions) = 0.3% of limit
- 1 build = 2-3 minutes = 1% of limit

💰 **Total cost: $0** (well within free tier)

## Support

If you run into issues:

1. Check the [Troubleshooting](#troubleshooting) section
2. View Netlify function logs for errors
3. Test locally with `npm run netlify:dev`

## Next Steps

After deployment:
- [ ] Test voting flow with a test email
- [ ] Enable voting when ready
- [ ] Share links with members
- [ ] Monitor results in admin panel
- [ ] Disable voting when election ends
- [ ] Export final results (screenshot admin page)

Good luck with your election! 🗳️

