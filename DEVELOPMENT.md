# FlixFlowBz Setup & Development Guide

## Project Overview

**FlixFlowBz** is a production-ready SaaS application for managing shared Netflix accounts. It allows businesses to:
- Manage multiple Netflix accounts
- Track customers and assign profiles
- Handle monthly billing and payments
- Analyze profitability by account
- Optimize customer count for maximum profit
- Send WhatsApp notifications to customers

---

## 📦 What's Included

### Core Application Files
```
src/
├── app.html              # HTML template
├── app.css               # Global styles (Material 3 design system)
├── routes/
│   ├── +layout.svelte    # Main layout with sidebar
│   ├── +page.svelte      # Dashboard
│   ├── accounts/         # Netflix accounts management
│   ├── customers/        # Customer management
│   ├── optimization/     # Profit optimization
│   └── api/              # Backend routes (to be created)
└── lib/
    ├── components/       # Reusable Svelte components
    ├── services/         # Business logic & algorithms
    │   ├── notifications.ts   # WhatsApp abstraction layer
    │   └── optimization.ts    # Profit optimizer algorithm
    └── supabase.js       # Database client
```

### Configuration Files
- `package.json` - Dependencies and scripts
- `svelte.config.js` - Svelte configuration
- `vite.config.js` - Build tool configuration
- `tsconfig.json` - TypeScript configuration
- `.env.example` - Environment variables template
- `database.sql` - PostgreSQL schema

---

## 🚀 Getting Started

### Step 1: Install Dependencies

```bash
npm install
```

This installs:
- SvelteKit (frontend framework)
- Vite (build tool)
- Supabase client (database)
- Chart.js (data visualization)

### Step 2: Set Up Database

#### Option A: Supabase (Recommended - Free & Hosted)

1. Go to [supabase.com](https://supabase.com) and sign up
2. Create a new project
3. Wait for project initialization
4. Go to **SQL Editor** in your project
5. Click "New Query" and paste `database.sql` contents
6. Click "Run" to create all tables
7. Go to **Project Settings → API** and copy:
   - **Project URL** → `VITE_SUPABASE_URL`
   - **Anon public key** → `VITE_SUPABASE_ANON_KEY`

#### Option B: Local PostgreSQL

```bash
# Install PostgreSQL if not already installed
# macOS
brew install postgresql

# Ubuntu/Debian
sudo apt-get install postgresql postgresql-contrib

# Start PostgreSQL service
brew services start postgresql

# Create database
createdb flixflowbz

# Import schema
psql flixflowbz < database.sql

# Update .env.local with local connection details
```

### Step 3: Configure Environment Variables

```bash
# Copy template
cp .env.example .env.local
```

Edit `.env.local`:

```env
# Database (Supabase example)
VITE_SUPABASE_URL=https://xyzabc.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbG...your-key...

# Choose notification provider: twilio, whatsapp-cloud, or messagebird
VITE_WA_PROVIDER=whatsapp-cloud

# If using WhatsApp Cloud API (Meta)
VITE_WA_PHONE_NUMBER_ID=1234567890
VITE_WA_ACCESS_TOKEN=EAABsZ...your-token...
VITE_WA_BUSINESS_ACCOUNT_ID=111222333

# If using Twilio
# VITE_TWILIO_ACCOUNT_SID=ACxxxxxx
# VITE_TWILIO_AUTH_TOKEN=your-token
# VITE_TWILIO_FROM_NUMBER=+1234567890
```

### Step 4: Run Development Server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser

---

## 🔧 Key Features Already Implemented

✅ **Dashboard** - Metrics, charts, overview
✅ **Accounts Page** - View and add Netflix accounts
✅ **Customers Page** - Manage customers with filtering
✅ **Optimization Engine** - Profit calculator with recommendations
✅ **Dark Theme UI** - Material 3 design system
✅ **WhatsApp Abstraction** - Multi-provider support
✅ **Database Schema** - Complete PostgreSQL schema with sample data

---

## 📝 Next Steps for Development

### 1. Create API Endpoints

Create backend routes in `src/routes/api/`:

```typescript
// src/routes/api/accounts/+server.ts
import { json } from '@sveltejs/kit';
import { supabase } from '$lib/supabase';

export async function GET() {
  const { data, error } = await supabase
    .from('accounts')
    .select('*');

  return json({ data, error });
}

export async function POST({ request }) {
  const body = await request.json();
  const { data, error } = await supabase
    .from('accounts')
    .insert([body])
    .select();

  return json({ data, error });
}
```

### 2. Implement Authentication

```typescript
// src/lib/auth.ts
import { supabase } from './supabase';

export async function login(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password
  });
  return { data, error };
}

export async function logout() {
  await supabase.auth.signOut();
}
```

### 3. Add More Pages

Copy the structure from existing pages:
- **Payments** - Payment tracking
- **Profitability** - Revenue analysis
- **Logs** - Activity history
- **WhatsApp** - Template management

### 4. Test WhatsApp Integration

```typescript
import { notificationProvider } from '$lib/services/notifications';

// Send a test message
await notificationProvider.send(
  '+1234567890',
  'Hi! This is a test message from FlixFlowBz'
);
```

---

## 🏗️ Project Architecture

### Component Structure
- **Pages** (`src/routes/*/+page.svelte`) - Full pages with data
- **Components** (`src/lib/components/`) - Reusable UI parts
- **Services** (`src/lib/services/`) - Business logic

### Data Flow
1. User interacts with page component
2. Component calls API endpoint or service
3. Service fetches from database via Supabase
4. Data returned to component and rendered

### Styling
- Global styles in `src/app.css`
- CSS custom properties for theming
- Scoped styles in components

---

## 🔐 Security Best Practices

✅ **Environment Variables** - Never commit secrets
✅ **Supabase RLS** - Configure row-level security policies
✅ **Password Hashing** - Use bcrypt on server
✅ **JWT Tokens** - Supabase handles authentication
✅ **HTTPS** - Enable in production
✅ **Rate Limiting** - Add to API endpoints
✅ **Audit Logs** - Track all modifications

---

## 📊 Database Tables Overview

| Table | Purpose |
|-------|---------|
| `accounts` | Netflix account credentials and plans |
| `customers` | Customer info and assignments |
| `payments` | Monthly billing and payment tracking |
| `subscriptions` | Subscription history |
| `notifications` | Sent WhatsApp messages log |
| `notification_templates` | Message templates |
| `activity_logs` | Audit trail of all actions |
| `admin_users` | Admin authentication |

---

## 🚀 Deployment

### Deploy to Vercel (Recommended)

```bash
# Push to GitHub
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourusername/FlixFlowBz
git push -u origin main

# Import to Vercel
# 1. Go to vercel.com
# 2. Click "New Project"
# 3. Select your repo
# 4. Add environment variables
# 5. Deploy
```

### Deploy to Other Platforms

- **Railway**: `vercel.json` auto-detected
- **Fly.io**: Requires Dockerfile
- **AWS Amplify**: GitHub integration

---

## 🛠️ Development Commands

```bash
# Start dev server
npm run dev

# Preview production build
npm run preview

# Build for production
npm run build

# Format code
npm run format

# Lint
npm run lint
```

---

## 📚 File Structure Explanation

### Key Files

```
FlixFlowBz/
├── src/
│   ├── app.html              # HTML entry point
│   ├── app.css               # Global styles
│   ├── routes/
│   │   ├── +layout.svelte    # Sidebar + content layout
│   │   ├── +page.svelte      # Dashboard page
│   │   ├── accounts/+page.svelte      # Accounts management
│   │   ├── customers/+page.svelte     # Customers management
│   │   └── optimization/+page.svelte  # Profit optimizer
│   └── lib/
│       ├── services/
│       │   ├── notifications.ts       # WhatsApp providers
│       │   └── optimization.ts        # Profit algorithm
│       ├── components/
│       │   ├── Sidebar.svelte
│       │   ├── Topbar.svelte
│       │   └── MetricCard.svelte
│       └── supabase.js                # Database client
├── database.sql              # Database schema
├── package.json
├── svelte.config.js
├── vite.config.js
├── tsconfig.json
├── .env.example
└── README.md
```

---

## 🐛 Troubleshooting

### "Cannot find module '$lib/...'"
- Check tsconfig.json paths are correct
- Clear node_modules and run `npm install`
- Restart dev server

### "Supabase connection failed"
- Verify VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env.local
- Check your project is running on supabase.com
- Ensure your IP isn't blocked

### "WhatsApp messages not sending"
- Verify phone number format (include country code: +1234567890)
- Check VITE_WA_PROVIDER matches your credentials
- Review browser console for error details

### Charts not displaying
- Ensure Chart.js is loaded in app.html
- Check canvas element has an ID
- Verify data structure matches Chart.js format

---

## 💡 Tips & Best Practices

1. **Use .env.local** - Never commit real credentials
2. **Start with mock data** - Test UI before database
3. **Component reusability** - Create components, don't repeat code
4. **Type safety** - Use TypeScript for services
5. **Responsive design** - Test on mobile using browser DevTools

---

## 📖 Additional Resources

- [SvelteKit Documentation](https://kit.svelte.dev)
- [Supabase Documentation](https://supabase.com/docs)
- [Svelte 5 Guide](https://svelte.dev/docs)
- [WhatsApp Business API](https://www.whatsapp.com/business/api/)
- [Chart.js Documentation](https://www.chartjs.org/docs/latest/)

---

## ❓ Questions?

Refer to the main README.md for architecture overview and feature details.

Happy coding! 🚀
