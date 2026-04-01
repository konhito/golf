# Admin Panel Setup Guide

## Overview

This guide explains how to set up and access the comprehensive admin dashboard for the Golf Charity Subscription Platform.

## Admin Requirements

The admin panel is protected and requires:
1. A user account with the email configured in `ADMIN_EMAIL` environment variable
2. Authentication via the standard signup/login flow
3. Access to `/admin` route

## Setup Instructions

### Step 1: Create Admin Account in Supabase

1. Go to your Supabase project: https://app.supabase.com
2. Navigate to **Authentication** → **Users**
3. Click **Add User** and fill in:
   - **Email**: `admin@example.com` (or your preferred admin email)
   - **Password**: Set a strong password (min. 8 characters)
   - Other fields are optional

### Step 2: Update Environment Variable

Update your `.env.local` file with the admin email:

```env
ADMIN_EMAIL=admin@example.com
```

> **Security Note**: For production, use a custom domain email (e.g., `admin@yourdomain.com`)

### Step 3: Access Admin Panel

1. Navigate to the app's login page: `http://localhost:3000/login`
2. Sign in with the admin email and password
3. Click on `/admin` or navigate directly to `http://localhost:3000/admin`
4. The admin dashboard will load with full platform visibility

## Admin Dashboard Features

### 📊 Key Metrics
- **Total Users**: Count of all registered users
- **Active Subscriptions**: Currently active subscriber accounts
- **Total Charities**: Number of participating charities
- **Prize Pools**: Number of winners/draws executed

### 🎯 Monthly Draw Management
- Run the monthly prize draw with one click
- Automatically processes eligible participants
- Updates winner records and prize amounts

### 🤝 Charity Administration
Each charity card displays:
- **Charity Name & Description**: Full charity information
- **Users Contributing**: Number of users supporting this charity
- **Average Contribution**: Mean percentage of donations toward this charity
- **Related Scores**: Activity metrics tied to this charity
- **Charity ID**: Unique identifier for integration purposes

### 👥 User Statistics
- Real-time user count with active subscription status
- Role-based access control (admin-only routes)
- User-charity relationship tracking

### 🏆 Winners Management
- View recent prize winners
- Track prize amounts and draw dates
- Monitor match counts and winner status
- Access last 10 winners with timestamp

### 📈 Activity Monitoring
- Recent scores submitted (last 20)
- User participation patterns
- Score-to-charity mapping
- Real-time platform activity feed

## Security Best Practices

### For Development
- Use test credentials that are easy to remember
- Store credentials securely in `.env.local` (not git-tracked)
- Only share admin access with authorized team members

### For Production
- Use a strong, unique password (20+ characters recommended)
- Enable 2FA in Supabase Authentication settings
- Regularly rotate admin credentials
- Monitor admin activity logs in Supabase dashboard
- Restrict admin email domain (e.g., company domain only)

## SQL Alternative (Direct Database Access)

If you have direct Supabase database access and want to create the admin account via SQL:

```sql
-- Create admin user directly in auth.users (advanced - requires careful handling)
-- Recommended: Use Supabase Console GUI instead

-- Create admin profile
INSERT INTO public.profiles (id, full_name, email, created_at)
VALUES (
  'admin-user-id-here',
  'Admin',
  'admin@example.com',
  NOW()
)
ON CONFLICT DO NOTHING;
```

> **⚠️ Note**: Direct database modifications should be avoided. Always prefer using the Supabase Console UI.

## Environment Variables Reference

```env
# Required for admin access
ADMIN_EMAIL=admin@example.com

# Optional admin settings
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Supabase credentials (already configured)
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

## Troubleshooting

### "Access denied" on admin panel
- **Cause**: User email doesn't match `ADMIN_EMAIL` environment variable
- **Solution**: 
  1. Verify `ADMIN_EMAIL` in `.env.local`
  2. Ensure logged-in user has the correct email
  3. Check for typos (emails are case-insensitive but should match)

### Admin user password reset
1. Go to Supabase Console → Authentication
2. Find the admin user by email
3. Click the three dots → Reset password
4. User will receive a password reset email

### Missing charity data on dashboard
- **Cause**: Charities not imported to Supabase
- **Solution**: Ensure charities are seeded in the database via SQL migration

### Dashboard loading slowly
- **Cause**: Large number of scores/participants to process
- **Solution**: Consider adding pagination or filtering to the admin dashboard

## Admin Dashboard URLs

- Main dashboard: `http://localhost:3000/admin`
- Login page: `http://localhost:3000/login`
- Signup page: `http://localhost:3000/signup` (not required for admin)

## Advanced: Multiple Admins

To add additional admin users:

1. **Create the user** in Supabase Console (Authentication → Users)
2. **Update environment variable** to accept multiple admins:

```typescript
// In app/admin/page.tsx
if (!user || !process.env.ADMIN_EMAILS?.split(',').includes(user.email)) {
  return <main>Access denied.</main>;
}
```

3. **Update .env.local**:
```env
ADMIN_EMAILS=admin@example.com,admin2@example.com,manager@example.com
```

## Support & Documentation

- [Supabase Auth Docs](https://supabase.com/docs/guides/auth)
- [Next.js App Router](https://nextjs.org/docs/app)
- [Project Repository](./README.md)
