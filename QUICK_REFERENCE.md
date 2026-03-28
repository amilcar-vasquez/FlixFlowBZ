# FlixFlowBz - Quick Reference Guide

## 🚀 Launch Commands

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Edit .env.local with your credentials
# Supabase: VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY
# WhatsApp: VITE_WA_PROVIDER, VITE_WA_* credentials

# Start development server
npm run dev

# Open browser
# http://localhost:5173
```

---

## 📁 Key Files & Paths

### Configuration
```
.env.example              → Environment variables template
package.json              → Dependencies and scripts
svelte.config.js          → Svelte configuration
vite.config.js            → Build configuration
tsconfig.json             → TypeScript configuration
```

### Database
```
database.sql              → PostgreSQL schema (run in Supabase)
```

### Pages (Add more here)
```
src/routes/+page.svelte                    → Dashboard
src/routes/accounts/+page.svelte           → Accounts management
src/routes/customers/+page.svelte          → Customers management
src/routes/optimization/+page.svelte       → Profit optimizer
```

### Components
```
src/lib/components/Sidebar.svelte          → Navigation
src/lib/components/Topbar.svelte           → Top bar
src/lib/components/MetricCard.svelte       → Metric display
```

### Services
```
src/lib/services/notifications.ts          → WhatsApp abstraction
src/lib/services/optimization.ts           → Profit algorithm
src/lib/supabase.js                        → Database client
```

### Styles
```
src/app.css                                 → Global styles (Material 3)
```

---

## 🎨 Colors & Theme

```css
/* Primary */
--red: #E50914 (Netflix brand)

/* Status Colors */
--green: #22c55e (success)
--amber: #f59e0b (warning)
--danger: #ef4444 (error)

/* Dark Theme */
--bg: #0d0d0d (main background)
--surface: #161616 (cards)
--surface2: #1e1e1e
--surface3: #252525

/* Text */
--text: #f0f0f0 (primary)
--text2: #aaa (secondary)
--text3: #666 (tertiary)
```

---

## 🧩 Component Usage

### MetricCard
```svelte
<MetricCard
  label="Monthly Revenue"
  value="$1,284"
  change="▲ 12% vs last month"
  color="green"
/>
```

### Modal
```svelte
<div class="modal-overlay open">
  <div class="modal">
    <div class="modal-title">Title</div>
    <!-- Content -->
    <div class="modal-footer">
      <button class="btn btn-ghost">Cancel</button>
      <button class="btn btn-primary">Save</button>
    </div>
  </div>
</div>
```

### Table
```svelte
<div class="card">
  <div class="table-wrap">
    <table>
      <thead><tr><th>Column</th></tr></thead>
      <tbody><tr><td>Data</td></tr></tbody>
    </table>
  </div>
</div>
```

---

## 🔌 API Patterns

### Service Usage (Future)
```typescript
// Accounts
GET /api/accounts
POST /api/accounts
PUT /api/accounts/:id
DELETE /api/accounts/:id

// Customers
GET /api/customers
POST /api/customers
PUT /api/customers/:id
DELETE /api/customers/:id

// Payments
GET /api/payments
POST /api/payments
PUT /api/payments/:id

// Notifications
POST /api/notifications/send
GET /api/notifications/sent
```

---

## 🧠 Database Tables

### accounts
```sql
id, email, password_hash, subscription_type,
max_profiles, extra_member_slots, monthly_cost,
status, created_at, updated_at
```

### customers
```sql
id, name, phone_number, account_id, profile_name,
monthly_billing, status, created_at, updated_at
```

### payments
```sql
id, customer_id, account_id, amount, due_date,
payment_date, status, month_year, created_at, updated_at
```

### notifications
```sql
id, customer_id, template_id, message_body, type,
status, sent_at, phone_number, provider, created_at
```

### notification_templates
```sql
id, name, template_type, subject, body, variables,
is_active, created_at
```

---

## 🔐 Authentication (Ready to Implement)

```javascript
import { supabase } from '$lib/supabase';

// Login
const { data, error } = await supabase.auth.signInWithPassword({
  email: 'admin@example.com',
  password: 'password'
});

// Logout
await supabase.auth.signOut();

// Get current user
const { data: { user } } = await supabase.auth.getUser();
```

---

## 💬 WhatsApp Integration

```typescript
import { notificationProvider } from '$lib/services/notifications';

// Send message
await notificationProvider.send(
  '+1234567890',
  'Hi! Your payment is due tomorrow.'
);

// Send template
await notificationProvider.sendTemplate(
  '+1234567890',
  'billing_reminder',
  {
    name: 'John',
    amount: '12.00',
    date: 'April 1st'
  }
);
```

**Supported Providers:**
- `twilio` - Twilio API
- `whatsapp-cloud` - Meta WhatsApp Business API
- `messagebird` - MessageBird API

---

## 📊 Optimization Algorithm

```typescript
import { optimizeAccount } from '$lib/services/optimization';

const analysis = optimizeAccount(
  22.99,  // subscription cost
  7.99,   // extra member cost
  12.00,  // price per customer
  4,      // max profiles
  2,      // max extra slots
  5       // current users
);

// Returns:
// {
//   optimal: { users, extraSlots, profit, ... },
//   currentProfit: 29.02,
//   optimalProfit: 41.02,
//   potentialGain: 12.00,
//   recommendation: "Add 1 more customer..."
// }
```

---

## 📈 Metric Examples

```svelte
<!-- Dashboard Metrics -->
<div class="metrics-grid">
  <MetricCard label="Revenue" value="$1,284" color="green" />
  <MetricCard label="Profit" value="$621" color="text" />
  <MetricCard label="Customers" value="31" />
  <MetricCard label="Overdue" value="5" color="danger" />
</div>
```

---

## 🎯 Status Badges

```svelte
<!-- Green - Active -->
<span class="badge badge-green">Active</span>

<!-- Red - Overdue -->
<span class="badge badge-red">Overdue</span>

<!-- Amber - Pending -->
<span class="badge badge-amber">Pending</span>

<!-- Blue - Inactive -->
<span class="badge badge-blue">Inactive</span>
```

---

## 📋 Common Tasks

### Add a New Page
1. Create `src/routes/pagename/+page.svelte`
2. Add to sidebar navigation in `src/lib/components/Sidebar.svelte`
3. Import components and add content

### Add a New Component
1. Create `src/lib/components/ComponentName.svelte`
2. Export props at top of script
3. Add styles in `<style>` block
4. Import and use in pages

### Connect to Database
1. Import `supabase` from `$lib/supabase`
2. Use `supabase.from('table').select()` etc.
3. Handle response and error
4. Update component state

### Send WhatsApp
1. Import `notificationProvider`
2. Call `send()` or `sendTemplate()`
3. Catch and handle errors

---

## 🐛 Debugging

### Check Console
```bash
# Browser DevTools (F12)
# Check Console tab for errors
```

### Verify Connection
```javascript
// In browser console
import { supabase } from './src/lib/supabase.js'
const { data, error } = await supabase.from('accounts').select()
console.log(data, error)
```

### Check Environment
```bash
# Verify .env.local exists
ls .env.local

# Check values are set
head -10 .env.local
```

---

## 📚 Documentation Files

| File | Purpose |
|------|---------|
| `README.md` | Main documentation (features, tech stack) |
| `DEVELOPMENT.md` | Step-by-step setup & development guide |
| `DELIVERY.md` | Complete inventory of deliverables |
| `QUICK_REFERENCE.md` | This file - quick lookup |

---

## 🚢 Deployment

### Vercel (One-Click)
1. Push repo to GitHub
2. Import to Vercel
3. Set environment variables
4. Deploy

### Local Testing
```bash
npm run build
npm run preview
```

---

## 💡 Tips

- Use `Ctrl+K` in VS Code to open command palette
- Use Chrome DevTools for responsive testing
- Test WhatsApp with a real number (use +1555 for testing)
- Keep environment variables in `.env.local` (never commit)
- Use SvelteKit's form actions when possible
- Leverage Svelte's reactivity with `let` and binding

---

## ❓ Common Issues

| Issue | Solution |
|-------|----------|
| Cannot find $lib | Check tsconfig.json paths |
| Supabase 404 | Verify URL and key in .env.local |
| WhatsApp not sending | Check phone format (+1234567890) |
| Port 5173 in use | Change with `npm run dev -- --port 5174` |
| Module not found | Run `npm install` again |

---

## 📞 Quick Links

- [SvelteKit Docs](https://kit.svelte.dev)
- [Supabase Docs](https://supabase.com/docs)
- [Svelte Docs](https://svelte.dev/docs)
- [Vite Docs](https://vitejs.dev)

---

**Last Updated:** March 28, 2026
**Version:** 1.0.0 - Production Ready
