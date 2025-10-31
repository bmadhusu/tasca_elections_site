# Environment Variables Setup

This file explains the environment variables needed for the voting application.

## Required Environment Variables

### `ADMIN_PASSWORD`
- **Purpose**: Password to access the admin dashboard
- **Format**: String (any characters)
- **Recommendation**: Use at least 12 characters with letters, numbers, and symbols
- **Example**: `MySecurePassword123!`
- **Security**: Keep this secret! Anyone with this password can control voting

## Note on Email Verification

This application validates that users enter a properly formatted email address (e.g., user@example.com), but **does not** restrict voting to a pre-approved list. Any valid email can vote once per position. Make sure to only share the voting link with your club members.

## Local Development Setup

1. Create a `.env` file in the project root (it's already in .gitignore):

```bash
ADMIN_PASSWORD=test_password_123
```

2. Run the dev server:
```bash
npm run netlify:dev
```

The `.env` file is automatically loaded by Netlify Dev.

## Netlify Deployment Setup

You have two ways to set environment variables on Netlify:

### Method 1: Netlify CLI

```bash
# Set admin password
netlify env:set ADMIN_PASSWORD "YourSecurePassword123"

# View all env vars
netlify env:list
```

### Method 2: Netlify Dashboard

1. Go to your site dashboard at [app.netlify.com](https://app.netlify.com)
2. Navigate to: **Site settings** → **Environment variables**
3. Click **Add a variable**
4. Add the variable:
   - Key: `ADMIN_PASSWORD`
     Value: `YourSecurePassword123`
     Scopes: All (Production, Deploy Preview, Branch Deploys)

5. Click **Save**
6. Trigger a new deploy (or changes take effect on next deploy)

## Updating Environment Variables

### Changing Admin Password

**CLI:**
```bash
netlify env:set ADMIN_PASSWORD "NewSecurePassword456"
```

**Dashboard:**
1. Go to Site settings → Environment variables  
2. Edit the `ADMIN_PASSWORD` variable
3. Save

## Security Best Practices

✅ **DO:**
- Use a strong, unique admin password
- Keep admin password private
- Only share voting link with legitimate club members
- Use the .env file for local development
- Keep .env in .gitignore (already configured)

❌ **DON'T:**
- Commit .env file to git
- Share admin password publicly
- Use weak passwords like "password123"
- Share voting link publicly where non-members can access it
- Share your Netlify access with unauthorized users

## Troubleshooting

### "Invalid admin password" error
- Check that ADMIN_PASSWORD is set correctly
- Make sure there are no extra spaces
- Try resetting the variable

### "Invalid email format" error
- Verify the email is properly formatted (user@domain.com)
- Check for typos or missing @ symbol
- Ensure email has a domain extension (.com, .org, etc.)

### Environment variables not working
- Check that variables are set in Netlify dashboard
- Try triggering a new deploy
- Check function logs in Netlify dashboard for errors
- Verify variable name is exactly: ADMIN_PASSWORD (case-sensitive)

## Example Configuration

```
ADMIN_PASSWORD=ClubElection2025!Secure
```

**Tip**: Use a password manager to generate and store a strong admin password.

## Viewing Environment Variables

### CLI
```bash
netlify env:list
```

### Dashboard
1. Go to Site settings
2. Click Environment variables
3. All variables are listed (values are hidden for security)

## Deleting Environment Variables

### CLI
```bash
netlify env:unset VARIABLE_NAME
```

### Dashboard
1. Go to Site settings → Environment variables
2. Click the trash icon next to the variable
3. Confirm deletion

---

For more information, see:
- [README.md](./README.md) - Full documentation
- [DEPLOYMENT.md](./DEPLOYMENT.md) - Deployment guide
- [QUICKSTART.md](./QUICKSTART.md) - Quick setup guide

