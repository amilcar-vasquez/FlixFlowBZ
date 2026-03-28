# FlixFlowBz - Database Setup Instructions

Complete this in order:

---

## STEP 1: Create Free Supabase Account

**Website:** https://supabase.com

1. Click **"Sign Up"** (top right)
2. Use email/GitHub to register (FREE tier available)
3. Create a new project
4. Wait for initialization (shows spinning wheel, takes ~2 minutes)
5. You'll see the dashboard with your project

---

## STEP 2: Get Your Database Credentials

**In Supabase Dashboard:**

1. Click **Settings** (bottom left, gear icon)
2. Click **API** (left sidebar)
3. You'll see two keys:
   - Copy **"Project URL"**
   - Copy **"anon public"** key (NOT the service_role key!)

**Example format:**
```
URL: https://xyzabc123defghijk.supabase.co
Key: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9eyJyb2xlIjoiYW5vbiJ9...
```

---

## STEP 3: Update `.env.local` File

**On your computer:**

1. Open file: `/home/amilcar/repos/FlixFlowBz/.env.local`
2. Replace these lines with your credentials from Step 2:

```env
VITE_SUPABASE_URL=https://your-actual-url.supabase.co
VITE_SUPABASE_ANON_KEY=your-actual-anon-key-here
```

3. **Save the file** (Ctrl+S or Cmd+S)

---

## STEP 4: Create Database Tables

**In Supabase Dashboard:**

1. Click **"SQL Editor"** (left sidebar)
2. Click **"New Query"** button
3. Open this file on your computer: `/home/amilcar/repos/FlixFlowBz/database.sql`
4. Copy **ALL the contents** (Ctrl+A, Ctrl+C)
5. Paste into Supabase SQL Editor
6. Click **"Run"** button (or press Ctrl+Enter)

**You should see:** "Success! 8 new tables created"

The output will show:
- ✅ accounts
- ✅ customers
- ✅ subscriptions
- ✅ payments
- ✅ notifications
- ✅ notification_templates
- ✅ activity_logs
- ✅ admin_users

Plus sample data (4 accounts, 20 customers automatically added!)

---

## STEP 5: Verify Tables Were Created

**In Supabase Dashboard:**

1. Click **"Table Editor"** (left sidebar)
2. On the left, you should see all 8 tables listed
3. Click on each to verify data is there

---

## STEP 6: Check App Connection

**Open your browser:**

1. Go to: **http://localhost:5174** (note: port 5174, not 5173)
2. Open **DevTools** (press F12)
3. Go to **Console** tab
4. You should see: **"✓ Data loaded from Supabase"**
5. Followed by counts:
   - Accounts: 4
   - Customers: 20
   - Payments: (varies)

**If you see this** ✅ **You're connected!**

---

## STEP 7: Test the App

**Try these actions:**

1. ✅ Go to **Accounts** page
   - Should show 4 Netflix accounts
   - Can click "Edit" or "Change PW"
   - Click "+ Add Account" to add new one

2. ✅ Go to **Customers** page
   - Should show 20 customers
   - Click filter buttons (All, Active, Overdue, etc.)
   - Can click "+ Add Customer" to add new one

3. ✅ Go to **Optimization** page
   - Drag the sliders
   - See profit calculations update in real-time
   - Shows recommendations for each account

---

## 🆘 TROUBLESHOOTING

### "App shows no data"
- Check DevTools Console (F12 → Console)
- Do you see an error like "Cannot read property..."?
- **Fix:** Make sure .env.local has correct URL and Key
- Save the file and refresh browser (F5)

### "Cannot connect to Supabase"
Error message: "Failed to fetch" or "CORS error"

**Fix:**
1. Verify Supabase project is **ACTIVE** (not paused)
2. Check URL doesn't have trailing slash: ✅ `https://xyz.supabase.co` ❌ `https://xyz.supabase.co/`
3. Make sure you copied **anon** key (not service_role)

### "Tables don't exist" or "Table accounts does not exist"
Error in Console: "relation \"accounts\" does not exist"

**Fix:**
1. Go back to Supabase SQL Editor
2. Copy ALL of database.sql contents again
3. Paste and click Run
4. Make sure you got the success message

### "Anon key not working"
Error: "invalid JWT" or "unauthorized"

**Fix:**
1. In Supabase, go to Settings → API
2. Look for **"anon public"** key (should show eyJ... prefix)
3. NOT the service_role key
4. Copy again and update .env.local
5. Refresh browser

### "localhost:5173 says Cannot GET /"
Port might be taken. Try **5174** instead or look at terminal output for the actual port.

---

## ✅ Success Checklist

- [ ] Supabase account created
- [ ] Credentials copied to .env.local
- [ ] database.sql executed successfully
- [ ] Tables visible in Supabase Table Editor
- [ ] App shows "✓ Data loaded from Supabase" in console
- [ ] Customers page shows 20 customers
- [ ] Accounts page shows 4 accounts
- [ ] Can click through pages without errors

---

## 📝 Your Credentials (Save Temporarily)

**Keep these until you paste them in .env.local:**

```
Project URL: ______________________________

Anon Key: _________________________________
```

**SECURITY NOTE:**
- Never share your anon key publicly
- Never commit .env.local to Git
- It's already in .gitignore ✅

---

## Next Steps After Database Connected

Once everything works:

1. **Build forms** - Accept customer/account input
2. **Add more pages** - Payments, Profitability, Logs, WhatsApp
3. **Implement API** - Create, Update, Delete operations
4. **Add authentication** - Login page for admin users
5. **Deploy to production** - Vercel or Railway

---

## Need Help?

**Check the console for error messages:**
1. Press F12 to open DevTools
2. Click "Console" tab
3. Look for red error messages
4. Copy the error and review the troubleshooting section above

**Common fixes:**
- `.env.local` wrong URL/Key → Update and refresh
- Tables not created → Run database.sql again
- App loads but no data → Check browser console for errors

---

**Once this is working, your FlixFlowBz app is fully connected to a real database!** 🎉

Next: Start building forms to create/update data in the database.
