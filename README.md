# TASCA Elections 2025 - Voting Application

A secure, modern voting application built with React, TypeScript, and Netlify Functions for conducting club elections.

## Features

- 🗳️ **8 Voting Positions**: Separate voting pages for each position
- 📧 **Email Verification**: Members verify identity via email (not stored)
- 🔒 **Admin Controls**: Enable/disable voting and view real-time results
- 📊 **Live Results Dashboard**: Admin can view vote tallies
- 🎨 **Modern UI**: Clean, responsive design for all devices
- ☁️ **Serverless**: Runs entirely on Netlify's free tier

## Positions

1. President
2. Executive Vice President
3. Vice President, Basic Sail
4. Assistant Vice President, Basic Sail
5. Secretary
6. Assistant Secretary
7. Treasurer
8. Assistant Treasurer

## Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Backend**: Netlify Functions (serverless)
- **Storage**: Netlify Blobs (built-in key-value store)
- **Hosting**: Netlify (free tier)
- **Routing**: React Router v6

## Local Development

### Prerequisites

- Node.js 18+ and npm
- Netlify CLI (installed via npm)

### Setup

1. **Clone or navigate to the repository**:
   ```bash
   cd voting_tasca_elections_2025
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Create environment variables**:
   
   Create a `.env` file in the root directory:
   ```bash
   # Admin password for accessing admin endpoints
   ADMIN_PASSWORD=your_secure_password_here
   ```

4. **Update candidate names**:
   
   Edit `netlify/functions/candidates.ts` to add the actual candidate names for each position:
   ```typescript
   const CANDIDATES = {
     'president': ['John Doe'],
     'executive-vice-president': ['Jane Smith'],
     // ... update other positions
   };
   ```

5. **Run development server**:
   ```bash
   npm run netlify:dev
   ```
   
   This will start both the Vite dev server and Netlify Functions locally.
   Open [http://localhost:8888](http://localhost:8888) in your browser.

## Deployment to Netlify

### Method 1: Netlify CLI (Recommended)

1. **Install Netlify CLI globally** (if not already installed):
   ```bash
   npm install -g netlify-cli
   ```

2. **Login to Netlify**:
   ```bash
   netlify login
   ```

3. **Initialize site**:
   ```bash
   netlify init
   ```
   
   Follow the prompts to create a new site or link to an existing one.

4. **Set environment variables** in Netlify:
   ```bash
   netlify env:set ADMIN_PASSWORD "your_secure_password"
   ```

5. **Deploy**:
   ```bash
   netlify deploy --prod
   ```

### Method 2: GitHub Integration

1. **Push code to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

2. **Connect to Netlify**:
   - Go to [https://app.netlify.com](https://app.netlify.com)
   - Click "Add new site" → "Import an existing project"
   - Connect your GitHub repository
   - Netlify will auto-detect the build settings

3. **Configure environment variables**:
   - Go to Site settings → Environment variables
   - Add:
     - `ADMIN_PASSWORD`: Your secure admin password

4. **Deploy**: Netlify will automatically build and deploy your site

### Post-Deployment Configuration

1. **Enable Netlify Blobs**:
   - Netlify Blobs is automatically available on all sites
   - No additional configuration needed

2. **Custom Domain** (optional):
   - Go to Site settings → Domain management
   - Add your custom domain

3. **Access your site**:
   - Your site will be available at `https://YOUR_SITE_NAME.netlify.app`

## Usage

### For Voters

1. Visit the home page
2. Select a position to vote for
3. Enter your email address (any valid email)
4. Select a candidate
5. Submit your vote
6. You can vote once per position

### For Administrators

1. Navigate to `/admin`
2. Enter the admin password
3. **Enable/Disable Voting**: Control when voting is open
4. **View Results**: See real-time vote tallies for all positions
5. **Reset Votes**: Clear all votes (use with caution)

## Security Considerations

- ✅ Email addresses are verified for format but **NOT stored**
- ✅ Any valid email can vote (no pre-registration required)
- ✅ Users can only vote once per position (tracked by email hash)
- ✅ Admin password required for all administrative actions
- ✅ Voting can be enabled/disabled to control election timing
- ⚠️ Keep your `ADMIN_PASSWORD` secure
- ⚠️ Use environment variables, never commit secrets to git
- ⚠️ Since any email can vote, share the voting link only with members

## Customization

### Adding More Candidates

Edit `netlify/functions/candidates.ts`:

```typescript
const CANDIDATES = {
  'president': ['Candidate 1', 'Candidate 2', 'Candidate 3'],
  // ... other positions
};
```

### Changing Positions

1. Update position list in `netlify/functions/candidates.ts`
2. Update position labels in `src/components/HomePage.tsx`
3. Update the `POSITIONS` array in `netlify/functions/vote.ts` and `admin.ts`

### Styling

- Edit `src/App.css` for component styles
- Edit `src/index.css` for global styles and CSS variables

## Troubleshooting

### "Invalid email format"
- Ensure the email is properly formatted (e.g., user@example.com)
- Check for typos or missing @ symbol

### "Voting is currently closed"
- Admin needs to enable voting from the admin dashboard

### "You have already voted for this position"
- Each email can only vote once per position
- Contact admin if you need votes reset

### Functions not working locally
- Make sure you're using `npm run netlify:dev` not just `npm run dev`
- Check that `.env` file exists with required variables

## Free Tier Limits

Netlify free tier includes:
- ✅ 100 GB bandwidth/month
- ✅ 300 build minutes/month
- ✅ Netlify Functions: 125,000 requests/month
- ✅ Netlify Blobs: Included in free tier

This should be more than sufficient for a small club election.

## Support

For issues or questions, contact the site administrator.

## License

This project is created for TASCA Elections 2025.

