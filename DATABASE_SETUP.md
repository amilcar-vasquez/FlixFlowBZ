# FlixFlowBz Database Setup Guide

## ✅ Step 1: Create Supabase Account

1. Go to: https://supabase.com
2. Sign up (free tier available)
3. Create a new project
4. Wait for initialization (~2 minutes)

---

## ✅ Step 2: Get Your Credentials

1. In Supabase dashboard, click **Project Settings** (bottom left)
2. Click **API** tab
3. Copy these values:
   - `Project URL` → Goes into `VITE_SUPABASE_URL`
   - `anon public` (under Service_role) → Goes into `VITE_SUPABASE_ANON_KEY`

Example values look like:
```
URL: https://xyzabc123defghij.supabase.co
Key: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

---

## ✅ Step 3: Update .env.local

Edit `/home/amilcar/repos/FlixFlowBz/.env.local`:

Replace these lines:
```
VITE_SUPABASE_URL=https://your-project-url.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

With your actual credentials (paste from Step 2).

**Save the file.**

---

## ✅ Step 4: Create Database Schema

1. In Supabase dashboard, go to **SQL Editor** (left sidebar)
2. Click **New Query**
3. Open the file: `/home/amilcar/repos/FlixFlowBz/database.sql`
4. Copy the entire contents
5. Paste into Supabase SQL Editor
6. Click **Run**

The tables will be created with sample data!

---

## ✅ Step 5: Verify Tables Created

In Supabase dashboard:
1. Go to **Table Editor** (left sidebar)
2. You should see 8 tables:
   - accounts ✓
   - customers ✓
   - payments ✓
   - subscriptions ✓
   - notifications ✓
   - notification_templates ✓
   - activity_logs ✓
   - admin_users ✓

---

## ✅ Step 6: Restart Dev Server

In your terminal:
```bash
source $HOME/.nvm/nvm.sh
npm run dev
```

The app will automatically connect to Supabase!

---

## ✅ Step 7: Test the Connection

In your browser:
1. Open: http://localhost:5173
2. Open DevTools (F12) → Console
3. You should see data loading from Supabase

---

## 🆘 Troubleshooting

### "Cannot connect to Supabase"
- Check .env.local has correct URL and KEY
- Verify Supabase project is active
- Restart dev server: `npm run dev`

### "Tables don't exist"
- Run database.sql in Supabase SQL Editor again
- Check no errors in SQL output

### "Anon key not working"
- Make sure you copied the `anon public` key (not `service_role`)
- Get it from: Settings → API → Project API keys

---

## 📝 Your Credentials (Keep Safe!)

Save these temporarily to fill in .env.local:

**Supabase URL:**
https://_____________________.supabase.co

**Anon Key:**
eyJ__________________________________________

Once pasted in .env.local, your credentials are secure (never commit .env.local to git!)
